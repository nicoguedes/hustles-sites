// Helpers compartilhados das Pages Functions do CustoKm (diário com login).
// Sem dependências: roda no runtime do Cloudflare (Workers).

export interface D1Result<T = unknown> {
  results: T[];
}
export interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  first<T = unknown>(): Promise<T | null>;
  all<T = unknown>(): Promise<D1Result<T>>;
  run(): Promise<unknown>;
}
export interface D1Database {
  prepare(sql: string): D1PreparedStatement;
  batch(statements: D1PreparedStatement[]): Promise<unknown[]>;
}

export interface Env {
  DB: D1Database;
  GOOGLE_CLIENT_ID: string;
  /** E-mails com acesso ao painel /admin, separados por vírgula (variável do projeto no Cloudflare). */
  ADMIN_EMAILS?: string;
  /** '1' quando o envio do resumo semanal (Resend + Worker agendado) estiver configurado. */
  EMAIL_SEMANAL_ATIVO?: string;
}

export interface Ctx {
  request: Request;
  env: Env;
}

export interface User {
  id: string;
  email: string;
  name: string | null;
  picture: string | null;
}

export const SESSION_COOKIE = 'ck_sid';
export const SESSION_DAYS = 90;

export function json(data: unknown, status = 200, headers: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...headers },
  });
}

export const error = (status: number, message: string) => json({ error: message }, status);

export function randomId(bytes = 32): string {
  const a = new Uint8Array(bytes);
  crypto.getRandomValues(a);
  return [...a].map((b) => b.toString(16).padStart(2, '0')).join('');
}

/** Data de hoje no fuso de Brasília (AAAA-MM-DD). */
export function todayBR(): string {
  return new Date(Date.now() - 3 * 3600_000).toISOString().slice(0, 10);
}

function getCookie(request: Request, name: string): string | null {
  const header = request.headers.get('cookie') || '';
  for (const part of header.split(';')) {
    const [k, ...v] = part.trim().split('=');
    if (k === name) return decodeURIComponent(v.join('='));
  }
  return null;
}

export function sessionCookie(id: string, maxAgeSeconds: number): string {
  return `${SESSION_COOKIE}=${id}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${maxAgeSeconds}`;
}

/**
 * Proteção CSRF para requisições que alteram dados: exige JSON e um cabeçalho próprio
 * (formulários de outros sites não conseguem enviar), além de origem igual quando presente.
 */
export function checkMutation(request: Request): Response | null {
  if (request.headers.get('x-custokm') !== '1') return error(403, 'Requisição inválida');
  const origin = request.headers.get('origin');
  if (origin && new URL(origin).host !== new URL(request.url).host) return error(403, 'Origem inválida');
  return null;
}

export async function getUser(ctx: Ctx): Promise<User | null> {
  const sid = getCookie(ctx.request, SESSION_COOKIE);
  if (!sid || !/^[0-9a-f]{64}$/.test(sid)) return null;
  return ctx.env.DB.prepare(
    `SELECT u.id, u.email, u.name, u.picture FROM sessions s JOIN users u ON u.id = s.user_id
     WHERE s.id = ? AND s.expires_at > ?`,
  )
    .bind(sid, Date.now())
    .first<User>();
}

export async function logEvent(env: Env, type: string, userId: string | null) {
  await env.DB.prepare('INSERT INTO events (type, user_id, day, created_at) VALUES (?, ?, ?, ?)')
    .bind(type, userId, todayBR(), Date.now())
    .run();
}

// ── Verificação do ID token do Google (Sign in with Google) ──────────────────

interface Jwk {
  kid: string;
  n: string;
  e: string;
  kty: string;
  alg?: string;
}
let jwksCache: { keys: Jwk[]; exp: number } | null = null;

async function googleKeys(): Promise<Jwk[]> {
  if (jwksCache && jwksCache.exp > Date.now()) return jwksCache.keys;
  const res = await fetch('https://www.googleapis.com/oauth2/v3/certs');
  if (!res.ok) throw new Error('Falha ao obter chaves do Google');
  const maxAge = Number(/max-age=(\d+)/.exec(res.headers.get('cache-control') || '')?.[1] || 3600);
  const { keys } = (await res.json()) as { keys: Jwk[] };
  jwksCache = { keys, exp: Date.now() + maxAge * 1000 };
  return keys;
}

function b64urlToBytes(s: string): Uint8Array {
  const b64 = s.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - (s.length % 4)) % 4);
  const bin = atob(b64);
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
}

export interface GoogleClaims {
  sub: string;
  email: string;
  email_verified: boolean;
  name?: string;
  picture?: string;
}

/** Valida assinatura (RS256), emissor, audiência (nosso Client ID) e validade do token. */
export async function verifyGoogleIdToken(token: string, clientId: string): Promise<GoogleClaims> {
  const parts = token.split('.');
  if (parts.length !== 3) throw new Error('Token malformado');
  const header = JSON.parse(new TextDecoder().decode(b64urlToBytes(parts[0])));
  const payload = JSON.parse(new TextDecoder().decode(b64urlToBytes(parts[1])));
  if (header.alg !== 'RS256') throw new Error('Algoritmo inválido');

  const jwk = (await googleKeys()).find((k) => k.kid === header.kid);
  if (!jwk) throw new Error('Chave desconhecida');
  const key = await crypto.subtle.importKey(
    'jwk',
    { kty: jwk.kty, n: jwk.n, e: jwk.e, alg: 'RS256', ext: true },
    { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
    false,
    ['verify'],
  );
  const ok = await crypto.subtle.verify(
    'RSASSA-PKCS1-v1_5',
    key,
    b64urlToBytes(parts[2]),
    new TextEncoder().encode(`${parts[0]}.${parts[1]}`),
  );
  if (!ok) throw new Error('Assinatura inválida');

  const now = Math.floor(Date.now() / 1000);
  if (!['accounts.google.com', 'https://accounts.google.com'].includes(payload.iss)) throw new Error('Emissor inválido');
  if (payload.aud !== clientId) throw new Error('Audiência inválida');
  if (typeof payload.exp !== 'number' || payload.exp < now) throw new Error('Token expirado');
  if (!payload.email || payload.email_verified !== true) throw new Error('E-mail não verificado');
  return payload as GoogleClaims;
}

import { type Ctx, SESSION_DAYS, checkMutation, error, json, logEvent, randomId, sessionCookie, verifyGoogleIdToken } from '../../_lib';

// POST /api/auth/google  { credential } → cria sessão (cookie HttpOnly)
export async function onRequestPost(ctx: Ctx): Promise<Response> {
  const bad = checkMutation(ctx.request);
  if (bad) return bad;
  const { credential } = (await ctx.request.json().catch(() => ({}))) as { credential?: string };
  if (!credential || credential.length > 4096) return error(400, 'Credencial ausente');

  let claims;
  try {
    claims = await verifyGoogleIdToken(credential, ctx.env.GOOGLE_CLIENT_ID);
  } catch (e) {
    return error(401, 'Não foi possível validar o login com o Google');
  }

  const db = ctx.env.DB;
  const now = Date.now();
  const existing = await db.prepare('SELECT id FROM users WHERE id = ?').bind(claims.sub).first();
  await db
    .prepare(
      `INSERT INTO users (id, email, name, picture, created_at, last_login_at) VALUES (?, ?, ?, ?, ?, ?)
       ON CONFLICT(id) DO UPDATE SET email = excluded.email, name = excluded.name, picture = excluded.picture, last_login_at = excluded.last_login_at`,
    )
    .bind(claims.sub, claims.email, claims.name ?? null, claims.picture ?? null, now, now)
    .run();

  const sid = randomId();
  const maxAge = SESSION_DAYS * 86400;
  await db.prepare('INSERT INTO sessions (id, user_id, created_at, expires_at) VALUES (?, ?, ?, ?)')
    .bind(sid, claims.sub, now, now + maxAge * 1000)
    .run();
  // Limpeza oportunista de sessões vencidas
  await db.prepare('DELETE FROM sessions WHERE expires_at < ?').bind(now).run();

  await logEvent(ctx.env, existing ? 'login' : 'signup', claims.sub);
  return json(
    { user: { email: claims.email, name: claims.name ?? null, picture: claims.picture ?? null }, novo: !existing },
    200,
    { 'set-cookie': sessionCookie(sid, maxAge) },
  );
}

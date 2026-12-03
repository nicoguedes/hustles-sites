import type { Ctx } from '../../_lib';

// GET /api/email/unsubscribe?t=TOKEN — descadastro de um clique (link em todo e-mail)
export async function onRequestGet(ctx: Ctx): Promise<Response> {
  const t = new URL(ctx.request.url).searchParams.get('t') || '';
  let ok = false;
  if (/^[0-9a-f]{48}$/.test(t)) {
    await ctx.env.DB.prepare('UPDATE email_prefs SET weekly = 0, updated_at = ? WHERE unsub_token = ?').bind(Date.now(), t).run();
    ok = true;
  }
  const msg = ok
    ? 'Pronto! Você não vai mais receber o resumo semanal do Diário do Motorista.'
    : 'Link inválido ou expirado.';
  return new Response(
    `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>CustoKm — e-mails</title></head>
<body style="font-family:system-ui,sans-serif;background:#030712;color:#e5e7eb;display:grid;place-items:center;min-height:100vh;margin:0">
<div style="max-width:420px;padding:24px;text-align:center"><p style="font-size:18px">${msg}</p>
<p><a href="/diario" style="color:#4ade80">Voltar ao diário</a></p></div></body></html>`,
    { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } },
  );
}
// RFC 8058: clientes de e-mail podem descadastrar com POST (List-Unsubscribe-Post)
export const onRequestPost = onRequestGet;

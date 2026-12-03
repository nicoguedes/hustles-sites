import { type Ctx, SESSION_COOKIE, checkMutation, json, sessionCookie } from '../../_lib';

// POST /api/auth/logout → apaga a sessão atual
export async function onRequestPost(ctx: Ctx): Promise<Response> {
  const bad = checkMutation(ctx.request);
  if (bad) return bad;
  const sid = (ctx.request.headers.get('cookie') || '').match(new RegExp(`${SESSION_COOKIE}=([0-9a-f]{64})`))?.[1];
  if (sid) await ctx.env.DB.prepare('DELETE FROM sessions WHERE id = ?').bind(sid).run();
  return json({ ok: true }, 200, { 'set-cookie': sessionCookie('', 0) });
}

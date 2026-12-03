import { type Ctx, checkMutation, error, getUser, json, logEvent, sessionCookie } from '../_lib';

// DELETE /api/account → apaga usuário, sessões, registros e configurações (LGPD)
export async function onRequestDelete(ctx: Ctx): Promise<Response> {
  const bad = checkMutation(ctx.request);
  if (bad) return bad;
  const user = await getUser(ctx);
  if (!user) return error(401, 'Faça login');
  const db = ctx.env.DB;
  await db.batch([
    db.prepare('DELETE FROM entries WHERE user_id = ?').bind(user.id),
    db.prepare('DELETE FROM settings WHERE user_id = ?').bind(user.id),
    db.prepare('DELETE FROM sessions WHERE user_id = ?').bind(user.id),
    db.prepare('UPDATE events SET user_id = NULL WHERE user_id = ?').bind(user.id),
    db.prepare('DELETE FROM users WHERE id = ?').bind(user.id),
  ]);
  await logEvent(ctx.env, 'account_deleted', null);
  return json({ ok: true }, 200, { 'set-cookie': sessionCookie('', 0) });
}

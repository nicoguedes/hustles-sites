import { type Ctx, checkMutation, error, getUser, json, logEvent, sessionCookie } from '../_lib';

// DELETE /api/account → apaga usuário, sessões, registros e configurações (LGPD).
// Antes, guarda um registro ANÔNIMO (datas e contagem de dias, sem nenhum identificador)
// para as métricas saberem quantas contas já existiram e quantas foram apagadas.
export async function onRequestDelete(ctx: Ctx): Promise<Response> {
  const bad = checkMutation(ctx.request);
  if (bad) return bad;
  const user = await getUser(ctx);
  if (!user) return error(401, 'Faça login');
  const db = ctx.env.DB;
  const admins = (ctx.env.ADMIN_EMAILS || '').split(',').map((s) => s.trim().toLowerCase()).filter(Boolean);
  const isAdmin = admins.includes(user.email.toLowerCase());

  const info = await db
    .prepare(
      `SELECT u.created_at AS created_at,
              (SELECT COUNT(*) FROM entries e WHERE e.user_id = u.id) AS entries_count,
              (SELECT MIN(day) FROM entries e WHERE e.user_id = u.id) AS first_day,
              (SELECT MAX(day) FROM entries e WHERE e.user_id = u.id) AS last_day
       FROM users u WHERE u.id = ?`,
    )
    .bind(user.id)
    .first<{ created_at: number; entries_count: number; first_day: string | null; last_day: string | null }>();

  await db.batch([
    ...(isAdmin ? [] : [db.prepare('INSERT INTO deleted_accounts (created_at, deleted_at, entries_count, first_day, last_day) VALUES (?, ?, ?, ?, ?)')
      .bind(info?.created_at ?? Date.now(), Date.now(), info?.entries_count ?? 0, info?.first_day ?? null, info?.last_day ?? null)]),
    db.prepare('DELETE FROM entries WHERE user_id = ?').bind(user.id),
    db.prepare('DELETE FROM settings WHERE user_id = ?').bind(user.id),
    db.prepare('DELETE FROM email_prefs WHERE user_id = ?').bind(user.id),
    db.prepare('DELETE FROM sessions WHERE user_id = ?').bind(user.id),
    // Eventos ficam só como contagem anônima
    // Eventos de admin são descartados; os dos demais ficam como contagem anônima
    isAdmin
      ? db.prepare('DELETE FROM events WHERE user_id = ?').bind(user.id)
      : db.prepare('UPDATE events SET user_id = NULL WHERE user_id = ?').bind(user.id),
    db.prepare('DELETE FROM users WHERE id = ?').bind(user.id),
  ]);
  if (!isAdmin) await logEvent(ctx.env, 'account_deleted', null);
  return json({ ok: true }, 200, { 'set-cookie': sessionCookie('', 0) });
}

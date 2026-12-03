import { type Ctx, error, getUser, json } from '../../_lib';

// GET /api/diario → todos os registros e configurações do usuário
export async function onRequestGet(ctx: Ctx): Promise<Response> {
  const user = await getUser(ctx);
  if (!user) return error(401, 'Faça login');
  const [entries, settings, email] = await Promise.all([
    ctx.env.DB.prepare('SELECT day, data, updated_at FROM entries WHERE user_id = ? ORDER BY day DESC LIMIT 1000').bind(user.id).all<{ day: string; data: string; updated_at: number }>(),
    ctx.env.DB.prepare('SELECT data FROM settings WHERE user_id = ?').bind(user.id).first<{ data: string }>(),
    ctx.env.DB.prepare('SELECT weekly FROM email_prefs WHERE user_id = ?').bind(user.id).first<{ weekly: number }>(),
  ]);
  return json({
    entries: entries.results.map((r) => ({ day: r.day, ...JSON.parse(r.data), updatedAt: r.updated_at })),
    settings: settings ? JSON.parse(settings.data) : null,
    emailSemanal: email?.weekly === 1,
  });
}

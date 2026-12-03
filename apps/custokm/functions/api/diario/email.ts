import { type Ctx, checkMutation, error, getUser, json, randomId } from '../../_lib';

// PUT /api/diario/email { weekly: boolean } — liga/desliga o resumo semanal por e-mail (opt-in)
export async function onRequestPut(ctx: Ctx): Promise<Response> {
  const bad = checkMutation(ctx.request);
  if (bad) return bad;
  const user = await getUser(ctx);
  if (!user) return error(401, 'Faça login');
  const { weekly } = (await ctx.request.json().catch(() => ({}))) as { weekly?: boolean };
  await ctx.env.DB.prepare(
    `INSERT INTO email_prefs (user_id, weekly, unsub_token, updated_at) VALUES (?, ?, ?, ?)
     ON CONFLICT(user_id) DO UPDATE SET weekly = excluded.weekly, updated_at = excluded.updated_at`,
  )
    .bind(user.id, weekly ? 1 : 0, randomId(24), Date.now())
    .run();
  return json({ ok: true, weekly: !!weekly });
}

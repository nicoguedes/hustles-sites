import { type Ctx, checkMutation, error, getUser, json, logEvent } from '../../_lib';

const NUM_FIELDS = ['uber', 'noventaENove', 'outros', 'km', 'horas', 'gastos'] as const;

function sanitize(body: Record<string, unknown>) {
  const day = String(body.day || '');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) return null;
  const data: Record<string, number | string> = {};
  for (const f of NUM_FIELDS) {
    const v = Number(body[f] ?? 0);
    if (!Number.isFinite(v) || v < 0 || v > 1_000_000) return null;
    data[f] = Math.round(v * 100) / 100;
  }
  if (typeof body.nota === 'string') data.nota = body.nota.slice(0, 280);
  return { day, data };
}

// PUT /api/diario/entry  { day, uber, noventaENove, outros, km, horas, gastos, nota? }
export async function onRequestPut(ctx: Ctx): Promise<Response> {
  const bad = checkMutation(ctx.request);
  if (bad) return bad;
  const user = await getUser(ctx);
  if (!user) return error(401, 'Faça login');
  const parsed = sanitize((await ctx.request.json().catch(() => ({}))) as Record<string, unknown>);
  if (!parsed) return error(400, 'Dados inválidos');
  const now = Date.now();
  await ctx.env.DB.prepare(
    `INSERT INTO entries (user_id, day, data, created_at, updated_at) VALUES (?, ?, ?, ?, ?)
     ON CONFLICT(user_id, day) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at`,
  )
    .bind(user.id, parsed.day, JSON.stringify(parsed.data), now, now)
    .run();
  await logEvent(ctx.env, 'entry', user.id);
  return json({ ok: true, updatedAt: now });
}

// DELETE /api/diario/entry?day=AAAA-MM-DD
export async function onRequestDelete(ctx: Ctx): Promise<Response> {
  const bad = checkMutation(ctx.request);
  if (bad) return bad;
  const user = await getUser(ctx);
  if (!user) return error(401, 'Faça login');
  const day = new URL(ctx.request.url).searchParams.get('day') || '';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) return error(400, 'Data inválida');
  await ctx.env.DB.prepare('DELETE FROM entries WHERE user_id = ? AND day = ?').bind(user.id, day).run();
  return json({ ok: true });
}

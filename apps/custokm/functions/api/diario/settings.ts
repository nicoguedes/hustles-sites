import { type Ctx, checkMutation, error, getUser, json } from '../../_lib';

// PUT /api/diario/settings  { modo, metaDia, diasSemana, gastoDiario } — preferências do diário
export async function onRequestPut(ctx: Ctx): Promise<Response> {
  const bad = checkMutation(ctx.request);
  if (bad) return bad;
  const user = await getUser(ctx);
  if (!user) return error(401, 'Faça login');
  const body = (await ctx.request.json().catch(() => ({}))) as Record<string, unknown>;
  const modo = body.modo === 'lucro' ? 'lucro' : 'faturamento';
  const metaDia = Number(body.metaDia);
  const diasSemana = Number(body.diasSemana);
  const gastoDiario = body.gastoDiario == null ? null : Number(body.gastoDiario);
  if (!(metaDia >= 0 && metaDia < 100_000) || !(diasSemana >= 1 && diasSemana <= 7)) return error(400, 'Dados inválidos');
  if (gastoDiario != null && !(gastoDiario >= 0 && gastoDiario < 100_000)) return error(400, 'Gasto diário inválido');
  const data = JSON.stringify({ modo, metaDia, diasSemana, gastoDiario });
  await ctx.env.DB.prepare(
    `INSERT INTO settings (user_id, data, updated_at) VALUES (?, ?, ?)
     ON CONFLICT(user_id) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at`,
  )
    .bind(user.id, data, Date.now())
    .run();
  return json({ ok: true });
}

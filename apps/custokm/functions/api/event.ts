import { type Ctx, checkMutation, getUser, json, logEvent } from '../_lib';

// POST /api/event { type } — eventos anônimos do funil (visita ao diário, clique em entrar)
const ALLOWED = new Set(['diario_view', 'login_click']);
export async function onRequestPost(ctx: Ctx): Promise<Response> {
  const bad = checkMutation(ctx.request);
  if (bad) return bad;
  const { type } = (await ctx.request.json().catch(() => ({}))) as { type?: string };
  if (!type || !ALLOWED.has(type)) return json({ ok: false }, 400);
  const user = await getUser(ctx);
  await logEvent(ctx.env, type, user?.id ?? null);
  return json({ ok: true });
}

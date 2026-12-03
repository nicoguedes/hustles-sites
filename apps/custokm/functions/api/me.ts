import { type Ctx, getUser, json } from '../_lib';

// GET /api/me → usuário logado ou null
export async function onRequestGet(ctx: Ctx): Promise<Response> {
  const user = await getUser(ctx);
  if (!user) return json({ user: null });
  const admins = (ctx.env.ADMIN_EMAILS || '').split(',').map((s) => s.trim().toLowerCase()).filter(Boolean);
  return json({ user: { email: user.email, name: user.name, picture: user.picture, admin: admins.includes(user.email.toLowerCase()) }, emailSemanalAtivo: ctx.env.EMAIL_SEMANAL_ATIVO === '1' });
}

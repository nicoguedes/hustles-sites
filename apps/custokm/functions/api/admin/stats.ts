import { type Ctx, error, getUser, json } from '../../_lib';

// GET /api/admin/stats → métricas de adoção do diário (só para ADMIN_EMAILS)
export async function onRequestGet(ctx: Ctx): Promise<Response> {
  const user = await getUser(ctx);
  if (!user) return error(401, 'Faça login');
  const admins = (ctx.env.ADMIN_EMAILS || '').split(',').map((s) => s.trim().toLowerCase()).filter(Boolean);
  if (!admins.includes(user.email.toLowerCase())) return error(403, 'Acesso restrito');

  const db = ctx.env.DB;
  const daysAgo = (n: number) => new Date(Date.now() - 3 * 3600_000 - n * 86400_000).toISOString().slice(0, 10);
  const d7 = daysAgo(6), d30 = daysAgo(29);
  const one = async <T,>(sql: string, ...b: unknown[]) => (await db.prepare(sql).bind(...b).first<T>())!;

  const [totals, dau, wau, mau, funnel, signupsByDay, activeByDay, entriesByDay, repeat, recentUsers] = await Promise.all([
    one<{ users: number; entries: number; withEntries: number; deleted: number; deletedUsed: number; deletedEntries: number }>(
      `SELECT (SELECT COUNT(*) FROM users) AS users, (SELECT COUNT(*) FROM entries) AS entries,
              (SELECT COUNT(DISTINCT user_id) FROM entries) AS withEntries,
              (SELECT COUNT(*) FROM deleted_accounts) AS deleted,
              (SELECT COUNT(*) FROM deleted_accounts WHERE entries_count > 0) AS deletedUsed,
              (SELECT COALESCE(SUM(entries_count), 0) FROM deleted_accounts) AS deletedEntries`,
    ),
    one<{ n: number }>(`SELECT COUNT(DISTINCT user_id) AS n FROM events WHERE type = 'entry' AND day = ?`, daysAgo(0)),
    one<{ n: number }>(`SELECT COUNT(DISTINCT user_id) AS n FROM events WHERE type = 'entry' AND day >= ?`, d7),
    one<{ n: number }>(`SELECT COUNT(DISTINCT user_id) AS n FROM events WHERE type = 'entry' AND day >= ?`, d30),
    db.prepare(`SELECT type, COUNT(*) AS n FROM events WHERE day >= ? GROUP BY type`).bind(d30).all<{ type: string; n: number }>(),
    db.prepare(`SELECT day, COUNT(*) AS n FROM events WHERE type = 'signup' AND day >= ? GROUP BY day ORDER BY day`).bind(d30).all<{ day: string; n: number }>(),
    db.prepare(`SELECT day, COUNT(DISTINCT user_id) AS n FROM events WHERE type = 'entry' AND day >= ? GROUP BY day ORDER BY day`).bind(d30).all<{ day: string; n: number }>(),
    db.prepare(`SELECT day, COUNT(*) AS n FROM events WHERE type = 'diario_view' AND day >= ? GROUP BY day ORDER BY day`).bind(d30).all<{ day: string; n: number }>(),
    one<{ n: number }>(`SELECT COUNT(*) AS n FROM (SELECT user_id FROM entries GROUP BY user_id HAVING COUNT(*) >= 2)`),
    db.prepare(`SELECT u.created_at, (SELECT COUNT(*) FROM entries e WHERE e.user_id = u.id) AS entries,
                       (SELECT MAX(day) FROM entries e WHERE e.user_id = u.id) AS lastDay
                FROM users u ORDER BY u.created_at DESC LIMIT 20`).all<{ created_at: number; entries: number; lastDay: string | null }>(),
  ]);

  const f = Object.fromEntries(funnel.results.map((r) => [r.type, r.n]));
  return json({
    geradoEm: new Date().toISOString(),
    totais: {
      jaCadastrados: totals.users + totals.deleted, // todas as contas que já existiram
      contasApagadas: totals.deleted,
      apagadasQueUsaram: totals.deletedUsed, // tinham anotado pelo menos 1 dia
      diasAnotadosHistorico: totals.entries + totals.deletedEntries,
      usuarios: totals.users, // contas ativas
      registros: totals.entries,
      usuariosComRegistro: totals.withEntries,
      usuariosQueVoltaram: repeat.n, // 2+ dias registrados
    },
    ativos: { hoje: dau.n, semana: wau.n, mes: mau.n },
    funil30d: {
      visitasDiario: f.diario_view ?? 0,
      cliquesEntrar: f.login_click ?? 0,
      cadastros: f.signup ?? 0,
      logins: f.login ?? 0,
      registrosSalvos: f.entry ?? 0,
      contasApagadas: f.account_deleted ?? 0,
    },
    porDia: { cadastros: signupsByDay.results, ativos: activeByDay.results, visitas: entriesByDay.results },
    // Sem e-mail/nome: só datas e contagens (privacidade)
    ultimosCadastros: recentUsers.results.map((u) => ({
      cadastro: new Date(u.created_at - 3 * 3600_000).toISOString().slice(0, 10),
      registros: u.entries,
      ultimoRegistro: u.lastDay,
    })),
  });
}

// Resumo semanal do Diário do Motorista — enviado toda segunda para quem ativou (opt-in).
interface D1 {
  prepare(sql: string): { bind(...v: unknown[]): { all<T>(): Promise<{ results: T[] }>; run(): Promise<unknown> } };
}
interface Env {
  DB: D1;
  RESEND_API_KEY: string;
  FROM: string;
  SITE: string;
}

const brl = (v: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v);
const isoBR = (d: Date) => new Date(d.getTime() - 3 * 3600_000).toISOString().slice(0, 10);

/** Semana anterior (segunda a domingo) em relação a "agora", no fuso de Brasília. */
function semanaAnterior(now = new Date()) {
  const hoje = new Date(isoBR(now) + 'T12:00:00Z');
  const dow = (hoje.getUTCDay() + 6) % 7; // 0 = segunda
  const fim = new Date(hoje.getTime() - (dow + 1) * 864e5); // domingo passado
  const ini = new Date(fim.getTime() - 6 * 864e5); // segunda passada
  return { ini: ini.toISOString().slice(0, 10), fim: fim.toISOString().slice(0, 10) };
}

interface Row {
  user_id: string;
  email: string;
  name: string | null;
  unsub_token: string;
  settings: string | null;
}
interface Entry {
  uber?: number;
  noventaENove?: number;
  outros?: number;
  gastos?: number;
}

function montarEmail(env: Env, r: Row, entries: Entry[], periodo: { ini: string; fim: string }) {
  const s = r.settings ? JSON.parse(r.settings) : {};
  const lucroMode = s.modo === 'lucro';
  const metaSemana = (Number(s.metaDia) || 0) * (Number(s.diasSemana) || 6);
  const fat = entries.reduce((t, e) => t + (e.uber || 0) + (e.noventaENove || 0) + (e.outros || 0), 0);
  const gastos = entries.reduce((t, e) => t + (e.gastos || 0), 0);
  const valor = lucroMode ? fat - gastos : fat;
  const palavra = lucroMode ? 'lucro' : 'faturamento';
  const nome = (r.name || '').split(' ')[0] || 'motorista';
  const bateu = metaSemana > 0 && valor >= metaSemana;
  const dataBR = (d: string) => d.split('-').reverse().slice(0, 2).join('/');
  const unsub = `${env.SITE}/api/email/unsubscribe?t=${r.unsub_token}`;

  const linhaMeta =
    metaSemana > 0
      ? bateu
        ? `🎯 Meta da semana batida! (${brl(metaSemana)})`
        : `Faltaram ${brl(metaSemana - valor)} para a meta de ${brl(metaSemana)}.`
      : '';
  const assunto =
    entries.length === 0
      ? `${nome}, sua semana no diário ficou em branco`
      : `Sua semana: ${brl(valor)} de ${palavra}${bateu ? ' 🎯' : ''}`;

  const corpo =
    entries.length === 0
      ? `<p>Você não anotou nenhum dia entre ${dataBR(periodo.ini)} e ${dataBR(periodo.fim)}.</p>
         <p>Leva 30 segundos por dia — e no fim da semana você sabe exatamente quanto ganhou.</p>`
      : `<p style="font-size:28px;font-weight:700;margin:8px 0;color:#16a34a">${brl(valor)}</p>
         <p style="margin:0 0 12px">de ${palavra} entre ${dataBR(periodo.ini)} e ${dataBR(periodo.fim)} · ${entries.length} dia(s) anotado(s)</p>
         ${lucroMode ? `<p style="margin:0">Faturamento ${brl(fat)} − gastos ${brl(gastos)}</p>` : ''}
         ${linhaMeta ? `<p style="margin:12px 0 0"><strong>${linhaMeta}</strong></p>` : ''}`;

  const html = `<!doctype html><html lang="pt-BR"><body style="font-family:system-ui,-apple-system,sans-serif;background:#f3f4f6;margin:0;padding:24px">
<div style="max-width:480px;margin:0 auto;background:#fff;border-radius:16px;padding:24px;color:#111827">
<p style="margin:0 0 4px;color:#16a34a;font-weight:700">CustoKm · Diário do Motorista</p>
<p style="margin:0 0 16px">Olá, ${nome}!</p>
${corpo}
<p style="margin:24px 0"><a href="${env.SITE}/diario?origem=email" style="background:#22c55e;color:#052e16;padding:12px 20px;border-radius:12px;text-decoration:none;font-weight:700">Abrir meu diário</a></p>
<p style="font-size:12px;color:#6b7280">Você recebe este resumo porque ativou no Diário do Motorista. <a href="${unsub}" style="color:#6b7280">Não quero mais receber</a>.</p>
</div></body></html>`;

  return { assunto, html, unsub };
}

async function enviar(env: Env, para: string, assunto: string, html: string, unsub: string) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, 'content-type': 'application/json' },
    body: JSON.stringify({
      from: env.FROM,
      to: [para],
      // Respostas vão para contato@ (Cloudflare Email Routing encaminha para o dono)
      reply_to: 'contato@custokm.com.br',
      subject: assunto,
      html,
      headers: { 'List-Unsubscribe': `<${unsub}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' },
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
}

export default {
  async scheduled(_event: unknown, env: Env) {
    const periodo = semanaAnterior();
    const { results: users } = await env.DB.prepare(
      `SELECT u.id AS user_id, u.email, u.name, p.unsub_token, s.data AS settings
       FROM email_prefs p JOIN users u ON u.id = p.user_id LEFT JOIN settings s ON s.user_id = u.id
       WHERE p.weekly = 1 AND (p.last_sent IS NULL OR p.last_sent < ?)`,
    )
      .bind(periodo.fim)
      .all<Row>();

    for (const r of users) {
      try {
        const { results } = await env.DB.prepare('SELECT data FROM entries WHERE user_id = ? AND day BETWEEN ? AND ?')
          .bind(r.user_id, periodo.ini, periodo.fim)
          .all<{ data: string }>();
        const entries = results.map((x) => JSON.parse(x.data) as Entry);
        const { assunto, html, unsub } = montarEmail(env, r, entries, periodo);
        await enviar(env, r.email, assunto, html, unsub);
        await env.DB.prepare('UPDATE email_prefs SET last_sent = ? WHERE user_id = ?').bind(periodo.fim, r.user_id).run();
      } catch (e) {
        console.error('falha ao enviar para um usuário', (e as Error).message);
      }
    }
  },
};

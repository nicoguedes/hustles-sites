'use client';

import { useEffect, useState } from 'react';

interface Serie { day: string; n: number }
interface Stats {
  geradoEm: string;
  totais: { jaCadastrados: number; contasApagadas: number; apagadasQueUsaram: number; diasAnotadosHistorico: number; usuarios: number; registros: number; usuariosComRegistro: number; usuariosQueVoltaram: number };
  ativos: { hoje: number; semana: number; mes: number };
  funil30d: { visitasDiario: number; cliquesEntrar: number; cadastros: number; logins: number; registrosSalvos: number; contasApagadas: number };
  porDia: { cadastros: Serie[]; ativos: Serie[]; visitas: Serie[] };
  ultimosCadastros: { cadastro: string; registros: number; ultimoRegistro: string | null }[];
}

const pct = (a: number, b: number) => (b > 0 ? `${Math.round((a / b) * 100)}%` : '—');

function Card({ label, value, hint }: { label: string; value: string | number; hint?: string }) {
  return (
    <div className="rounded-2xl border border-gray-800 bg-gray-900 p-4">
      <p className="text-xs text-gray-500">{label}</p>
      <p className="mt-1 text-2xl font-bold text-white">{value}</p>
      {hint && <p className="mt-1 text-[11px] text-gray-600">{hint}</p>}
    </div>
  );
}

/** Barras dos últimos 30 dias (dias sem dado = 0). */
function Barras({ titulo, serie, cor }: { titulo: string; serie: Serie[]; cor: string }) {
  const dias: { day: string; n: number }[] = [];
  for (let i = 29; i >= 0; i--) {
    const d = new Date(Date.now() - 3 * 3600_000 - i * 86400_000).toISOString().slice(0, 10);
    dias.push({ day: d, n: serie.find((s) => s.day === d)?.n ?? 0 });
  }
  const max = Math.max(1, ...dias.map((d) => d.n));
  return (
    <div className="rounded-2xl border border-gray-800 bg-gray-900 p-4">
      <p className="text-sm font-semibold text-gray-300">{titulo} <span className="text-xs font-normal text-gray-600">· últimos 30 dias</span></p>
      <div className="mt-3 flex h-24 items-end gap-[3px]">
        {dias.map((d) => (
          <div key={d.day} className="group relative flex-1">
            <div className={`${cor} rounded-sm`} style={{ height: `${(d.n / max) * 96}px`, minHeight: d.n ? 3 : 1, opacity: d.n ? 1 : 0.25 }} />
            <span className="pointer-events-none absolute -top-6 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded bg-gray-800 px-1.5 py-0.5 text-[10px] text-gray-200 group-hover:block">
              {d.day.slice(8)}/{d.day.slice(5, 7)}: {d.n}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AdminStats() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/admin/stats', { credentials: 'same-origin' })
      .then(async (r) => {
        const body = await r.json();
        if (!r.ok) throw new Error(r.status === 401 ? 'Faça login no diário com sua conta de administrador.' : body.error);
        setStats(body);
      })
      .catch((e) => setErro(e.message));
  }, []);

  if (erro)
    return (
      <p className="text-sm text-amber-400">
        {erro} <a href="/diario" className="underline">Ir para o diário</a>
      </p>
    );
  if (!stats) return <div className="h-40 animate-pulse rounded-2xl bg-gray-900" />;

  const { totais, ativos, funil30d: f } = stats;
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Card label="Já se cadastraram" value={totais.jaCadastrados} hint="todas as contas, incluindo apagadas" />
        <Card label="Contas ativas" value={totais.usuarios} hint={`${pct(totais.usuarios, totais.jaCadastrados)} dos cadastros`} />
        <Card label="Contas apagadas" value={totais.contasApagadas} hint={`${pct(totais.contasApagadas, totais.jaCadastrados)} dos cadastros · ${totais.apagadasQueUsaram} tinham anotado dias`} />
        <Card label="Dias anotados (histórico)" value={totais.diasAnotadosHistorico} hint="inclui contas apagadas" />
        <Card label="Ativos hoje" value={ativos.hoje} hint="salvaram um dia hoje" />
        <Card label="Ativos na semana" value={ativos.semana} hint="últimos 7 dias" />
        <Card label="Ativos no mês" value={ativos.mes} hint="últimos 30 dias" />
        <Card label="Dias anotados (contas ativas)" value={totais.registros} />
        <Card label="Já anotaram algum dia" value={pct(totais.usuariosComRegistro, totais.usuarios)} hint={`${totais.usuariosComRegistro} de ${totais.usuarios}`} />
        <Card label="Voltaram (2+ dias)" value={pct(totais.usuariosQueVoltaram, totais.usuarios)} hint={`${totais.usuariosQueVoltaram} usuários`} />
        <Card label="Dias por usuário ativo" value={totais.usuariosComRegistro ? (totais.registros / totais.usuariosComRegistro).toFixed(1) : '—'} />
      </div>

      <div className="rounded-2xl border border-gray-800 bg-gray-900 p-4">
        <p className="text-sm font-semibold text-gray-300">Funil · últimos 30 dias</p>
        <div className="mt-3 grid grid-cols-2 gap-3 text-center sm:grid-cols-4">
          {[
            ['Visitas ao diário', f.visitasDiario, ''],
            ['Clicaram em entrar', f.cliquesEntrar, pct(f.cliquesEntrar, f.visitasDiario)],
            ['Cadastros', f.cadastros, pct(f.cadastros, f.visitasDiario)],
            ['Dias salvos', f.registrosSalvos, ''],
          ].map(([k, v, p]) => (
            <div key={k as string} className="rounded-xl bg-gray-800/60 p-3">
              <p className="text-[11px] text-gray-500">{k}</p>
              <p className="text-lg font-bold text-white">{v}</p>
              {p && <p className="text-[11px] text-green-400">{p} das visitas</p>}
            </div>
          ))}
        </div>
        <p className="mt-2 text-[11px] text-gray-600">
          Logins de quem já tinha conta: {f.logins} · contas apagadas: {f.contasApagadas}. Visitas contadas uma vez por sessão.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <Barras titulo="Visitas ao diário" serie={stats.porDia.visitas} cor="bg-blue-500" />
        <Barras titulo="Cadastros" serie={stats.porDia.cadastros} cor="bg-green-500" />
        <Barras titulo="Usuários ativos" serie={stats.porDia.ativos} cor="bg-amber-500" />
      </div>

      <div className="rounded-2xl border border-gray-800 bg-gray-900 p-4">
        <p className="text-sm font-semibold text-gray-300">Últimos cadastros</p>
        <table className="mt-3 w-full text-sm">
          <thead className="text-xs text-gray-500">
            <tr><th className="text-left font-medium">Cadastro</th><th className="text-right font-medium">Dias anotados</th><th className="text-right font-medium">Último registro</th></tr>
          </thead>
          <tbody className="divide-y divide-gray-800">
            {stats.ultimosCadastros.map((u, i) => (
              <tr key={i}>
                <td className="py-1.5 text-gray-300">{u.cadastro.split('-').reverse().join('/')}</td>
                <td className="py-1.5 text-right text-white">{u.registros}</td>
                <td className="py-1.5 text-right text-gray-400">{u.ultimoRegistro ? u.ultimoRegistro.split('-').reverse().join('/') : '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-[11px] text-gray-600">Atualizado em {new Date(stats.geradoEm).toLocaleString('pt-BR')}.</p>
    </div>
  );
}

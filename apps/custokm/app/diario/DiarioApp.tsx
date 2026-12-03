'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { GOOGLE_CLIENT_ID } from '../data/auth';
import { custoPorKm } from '../lib/custo';
import { loadConfig } from '../lib/motoristaConfig';

// ── Tipos ──────────────────────────────────────────────────────────────────
interface Entry {
  day: string; // AAAA-MM-DD
  uber: number;
  noventaENove: number;
  outros: number;
  km: number;
  horas: number;
  gastos: number;
  nota?: string;
}
interface Settings {
  metaDia: number;
  diasSemana: number;
  custoKm: number | null; // null = usa o custo das calculadoras
}
interface User {
  email: string;
  name: string | null;
  picture: string | null;
  admin?: boolean;
}

declare global {
  interface Window {
    google?: {
      accounts: {
        id: {
          initialize(o: { client_id: string; callback: (r: { credential: string }) => void; ux_mode?: string }): void;
          renderButton(el: HTMLElement, o: Record<string, unknown>): void;
        };
      };
    };
  }
}

// ── Utilidades ─────────────────────────────────────────────────────────────
const fmt = (v: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v);
const num = (s: string) => {
  const v = parseFloat(s.replace(/\./g, '').replace(',', '.'));
  return Number.isFinite(v) && v >= 0 ? v : 0;
};
const toStr = (v: number) => (v ? String(v).replace('.', ',') : '');
const hojeBR = () => new Date(Date.now() - 3 * 3600_000).toISOString().slice(0, 10);
const dataBR = (d: string) => d.split('-').reverse().join('/');
const diaSemana = (d: string) =>
  new Date(d + 'T12:00:00').toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', '');

/** Segunda-feira da semana de uma data AAAA-MM-DD. */
function inicioSemana(d: string): string {
  const dt = new Date(d + 'T12:00:00');
  const dow = (dt.getDay() + 6) % 7; // 0 = segunda
  dt.setDate(dt.getDate() - dow);
  return dt.toISOString().slice(0, 10);
}

async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(path, {
    ...init,
    headers: { 'content-type': 'application/json', 'x-custokm': '1', ...(init?.headers || {}) },
    credentials: 'same-origin',
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error((body as { error?: string }).error || `Erro ${res.status}`);
  return body as T;
}

function track(type: 'diario_view' | 'login_click') {
  api('/api/event', { method: 'POST', body: JSON.stringify({ type }) }).catch(() => {});
}

function resumo(entries: Entry[], custoKm: number) {
  const fat = entries.reduce((s, e) => s + e.uber + e.noventaENove + e.outros, 0);
  const km = entries.reduce((s, e) => s + e.km, 0);
  const horas = entries.reduce((s, e) => s + e.horas, 0);
  const gastos = entries.reduce((s, e) => s + e.gastos, 0);
  const custoCarro = km * custoKm;
  const lucro = fat - custoCarro - gastos;
  return {
    fat,
    km,
    horas,
    gastos,
    custoCarro,
    lucro,
    porHora: horas > 0 ? lucro / horas : 0,
    porKm: km > 0 ? fat / km : 0,
    uber: entries.reduce((s, e) => s + e.uber, 0),
    noventaENove: entries.reduce((s, e) => s + e.noventaENove, 0),
    outros: entries.reduce((s, e) => s + e.outros, 0),
  };
}

const inputClass =
  'w-full rounded-xl border border-gray-700 bg-gray-800 px-4 py-3 text-sm text-white focus:ring-2 focus:ring-green-500 focus:border-green-500 placeholder-gray-500';

// ── Login ──────────────────────────────────────────────────────────────────
function LoginCard({ onLogin }: { onLogin: (u: User) => void }) {
  const btnRef = useRef<HTMLDivElement>(null);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    const init = () => {
      if (!window.google || !btnRef.current) return;
      window.google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: async ({ credential }) => {
          try {
            setErro(null);
            await api('/api/auth/google', { method: 'POST', body: JSON.stringify({ credential }) });
            const me = await api<{ user: User | null }>('/api/me'); // traz também o flag de admin
            if (me.user) onLogin(me.user);
          } catch (e) {
            setErro((e as Error).message);
          }
        },
      });
      window.google.accounts.id.renderButton(btnRef.current, {
        theme: 'filled_black',
        size: 'large',
        shape: 'pill',
        text: 'continue_with',
        locale: 'pt-BR',
        click_listener: () => track('login_click'),
      });
    };
    if (window.google) return init();
    const s = document.createElement('script');
    s.src = 'https://accounts.google.com/gsi/client';
    s.async = true;
    s.onload = init;
    document.head.appendChild(s);
  }, [onLogin]);

  return (
    <div className="rounded-2xl border border-green-500/30 bg-gradient-to-b from-green-500/10 to-gray-900 p-6 text-center">
      <h2 className="text-xl font-bold text-white">Comece seu diário em 10 segundos</h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-gray-400">
        Entre com sua conta Google para salvar seus dias, acompanhar a meta da semana e ver seu lucro real em
        qualquer celular. Grátis, sem senha.
      </p>
      <div className="mt-5 flex justify-center" ref={btnRef} />
      {erro && <p className="mt-3 text-sm text-red-400">{erro}</p>}
      <p className="mt-4 text-xs text-gray-600">
        Guardamos só seu nome, e-mail e os dados que você anotar. Você pode apagar tudo quando quiser.{' '}
        <a href="/privacidade" className="underline hover:text-green-400">Privacidade</a>
      </p>
    </div>
  );
}

// ── App ────────────────────────────────────────────────────────────────────
export function DiarioApp() {
  const [user, setUser] = useState<User | null | undefined>(undefined);
  const [entries, setEntries] = useState<Entry[]>([]);
  const [settings, setSettings] = useState<Settings>({ metaDia: 200, diasSemana: 6, custoKm: null });
  const [custoCalc, setCustoCalc] = useState(0.9);
  const [kmDiaCalc, setKmDiaCalc] = useState(200);
  const [status, setStatus] = useState<string | null>(null);
  const [confirmarApagar, setConfirmarApagar] = useState(false);

  // Formulário do dia
  const [day, setDay] = useState(hojeBR());
  const [f, setF] = useState({ uber: '', noventaENove: '', outros: '', km: '', horas: '', gastos: '', nota: '' });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setF((p) => ({ ...p, [k]: k === 'nota' ? e.target.value : e.target.value.replace(/[^0-9.,]/g, '') }));

  useEffect(() => {
    const { config } = loadConfig();
    setCustoCalc(Math.round(custoPorKm(config).total * 1000) / 1000);
    setKmDiaCalc(config.kmDia ?? 200);
    if (!sessionStorage.getItem('ck_diario_view')) {
      sessionStorage.setItem('ck_diario_view', '1');
      track('diario_view');
    }
    api<{ user: User | null }>('/api/me')
      .then((r) => setUser(r.user))
      .catch(() => setUser(null));
  }, []);

  const carregar = useCallback(async () => {
    const r = await api<{ entries: Entry[]; settings: Settings | null }>('/api/diario');
    setEntries(r.entries);
    if (r.settings) setSettings(r.settings);
  }, []);

  useEffect(() => {
    if (user) carregar().catch((e) => setStatus(e.message));
  }, [user, carregar]);

  // Preenche o formulário ao trocar de data, se já existir registro
  useEffect(() => {
    const e = entries.find((x) => x.day === day);
    setF(
      e
        ? { uber: toStr(e.uber), noventaENove: toStr(e.noventaENove), outros: toStr(e.outros), km: toStr(e.km), horas: toStr(e.horas), gastos: toStr(e.gastos), nota: e.nota ?? '' }
        : { uber: '', noventaENove: '', outros: '', km: '', horas: '', gastos: '', nota: '' },
    );
  }, [day, entries]);

  const custoKm = settings.custoKm ?? custoCalc;
  const faturamentoNecessario = settings.metaDia + custoKm * kmDiaCalc;

  const atual: Entry = {
    day,
    uber: num(f.uber),
    noventaENove: num(f.noventaENove),
    outros: num(f.outros),
    km: num(f.km),
    horas: num(f.horas),
    gastos: num(f.gastos),
    nota: f.nota || undefined,
  };
  const rAtual = resumo([atual], custoKm);
  // Sem km não dá para saber o custo do carro: não mostramos lucro nem deixamos salvar
  const temFaturamento = rAtual.fat > 0;
  const temKm = atual.km > 0;
  const preenchido = temFaturamento && temKm;

  const semanaIni = inicioSemana(hojeBR());
  const mesIni = hojeBR().slice(0, 8) + '01';
  const daSemana = useMemo(() => entries.filter((e) => e.day >= semanaIni), [entries, semanaIni]);
  const doMes = useMemo(() => entries.filter((e) => e.day >= mesIni), [entries, mesIni]);
  const rSemana = resumo(daSemana, custoKm);
  const rMes = resumo(doMes, custoKm);
  const metaSemana = settings.metaDia * settings.diasSemana;
  const pctSemana = metaSemana > 0 ? Math.min(100, Math.max(0, (rSemana.lucro / metaSemana) * 100)) : 0;

  const salvar = async () => {
    try {
      setStatus('Salvando…');
      await api('/api/diario/entry', { method: 'PUT', body: JSON.stringify(atual) });
      setEntries((prev) => [atual, ...prev.filter((e) => e.day !== day)].sort((a, b) => (a.day < b.day ? 1 : -1)));
      setStatus(`Dia ${dataBR(day)} salvo ✓`);
    } catch (e) {
      setStatus((e as Error).message);
    }
  };

  const apagarDia = async (d: string) => {
    await api(`/api/diario/entry?day=${d}`, { method: 'DELETE' });
    setEntries((prev) => prev.filter((e) => e.day !== d));
  };

  const salvarSettings = async (s: Settings) => {
    setSettings(s);
    api('/api/diario/settings', { method: 'PUT', body: JSON.stringify(s) }).catch(() => {});
  };

  const sair = async () => {
    await api('/api/auth/logout', { method: 'POST' }).catch(() => {});
    setUser(null);
    setEntries([]);
  };

  const apagarConta = async () => {
    await api('/api/account', { method: 'DELETE' });
    setUser(null);
    setEntries([]);
    setStatus('Sua conta e seus dados foram apagados.');
  };

  const exportarCSV = () => {
    const linhas = [
      ['data', 'uber', '99', 'outros', 'faturamento', 'km', 'horas', 'gastos_extras', 'custo_carro', 'lucro', 'nota'],
      ...[...entries].reverse().map((e) => {
        const r = resumo([e], custoKm);
        return [e.day, e.uber, e.noventaENove, e.outros, r.fat, e.km, e.horas, e.gastos, r.custoCarro.toFixed(2), r.lucro.toFixed(2), (e.nota ?? '').replace(/[;\n]/g, ' ')];
      }),
    ];
    const csv = linhas.map((l) => l.join(';')).join('\n');
    const url = URL.createObjectURL(new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `diario-custokm-${hojeBR()}.csv`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  if (user === undefined) {
    return <div className="h-48 animate-pulse rounded-2xl border border-gray-800 bg-gray-900" />;
  }
  if (user === null) {
    return (
      <>
        {status && <p className="mb-4 text-sm text-green-400">{status}</p>}
        <LoginCard onLogin={setUser} />
      </>
    );
  }

  const primeiroNome = (user.name || user.email).split(' ')[0];

  return (
    <div className="space-y-6">
      {/* Cabeçalho */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          {user.picture && <img src={user.picture} alt="" className="h-9 w-9 rounded-full" referrerPolicy="no-referrer" />}
          <p className="text-sm text-gray-300">
            Olá, <strong className="text-white">{primeiroNome}</strong>
          </p>
        </div>
        <div className="flex items-center gap-3 text-xs">
          {user.admin && <a href="/admin" className="text-gray-500 hover:text-green-400">Métricas</a>}
          <button onClick={sair} className="text-gray-500 hover:text-green-400">Sair</button>
        </div>
      </div>

      {/* Meta de hoje */}
      <section className="rounded-2xl border border-gray-800 bg-gray-900 p-5">
        <div className="grid gap-4 sm:grid-cols-3 sm:items-end">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-300">Meta de lucro por dia</label>
            <input type="number" min={0} step={10} value={settings.metaDia} onChange={(e) => salvarSettings({ ...settings, metaDia: Number(e.target.value) })} className={inputClass} />
          </div>
          <div className="sm:col-span-2 rounded-xl bg-green-500/10 px-4 py-3">
            <p className="text-sm text-gray-300">
              Para lucrar <strong className="text-white">{fmt(settings.metaDia)}</strong> hoje, fature cerca de{' '}
              <strong className="text-green-400 text-base">{fmt(faturamentoNecessario)}</strong>
            </p>
            <p className="mt-1 text-xs text-gray-500">
              Considerando {kmDiaCalc} km a {fmt(custoKm)}/km de custo do carro.{' '}
              <a href="/calculadoras/custo-km" className="underline hover:text-green-400">Ajustar meu custo</a>
            </p>
          </div>
        </div>
      </section>

      {/* Registrar dia */}
      <section className="rounded-2xl border border-gray-800 bg-gray-900 p-5">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-white">Anotar o dia</h2>
          <input type="date" value={day} max={hojeBR()} onChange={(e) => setDay(e.target.value || hojeBR())} className="rounded-xl border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-white" />
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-xs font-medium text-gray-300">Uber (R$)</label>
            <input inputMode="decimal" value={f.uber} onChange={set('uber')} placeholder="0" className={inputClass} />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-gray-300">99 (R$)</label>
            <input inputMode="decimal" value={f.noventaENove} onChange={set('noventaENove')} placeholder="0" className={inputClass} />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-gray-300">Outros apps (R$)</label>
            <input inputMode="decimal" value={f.outros} onChange={set('outros')} placeholder="0" className={inputClass} />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-gray-300">Km rodados</label>
            <input inputMode="decimal" value={f.km} onChange={set('km')} placeholder={`ex.: ${kmDiaCalc}`} className={`${inputClass} ${temFaturamento && !temKm ? 'border-amber-500/60' : ''}`} />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-gray-300">Horas online</label>
            <input inputMode="decimal" value={f.horas} onChange={set('horas')} placeholder="0" className={inputClass} />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-gray-300">Gastos extras (R$)</label>
            <input inputMode="decimal" value={f.gastos} onChange={set('gastos')} placeholder="alimentação, lavagem…" className={inputClass} />
          </div>
        </div>
        <details className="group mt-3">
          <summary className="cursor-pointer list-none text-xs text-gray-500 hover:text-green-400">+ Anotação</summary>
          <input value={f.nota} onChange={set('nota')} maxLength={280} placeholder="Ex.: dia de chuva, dinâmica alta à noite" className={`${inputClass} mt-2`} />
        </details>

        {temFaturamento && !temKm && (
          <div className="mt-4 rounded-xl bg-amber-500/10 px-4 py-3 text-sm text-amber-300">
            Informe os <strong>km rodados</strong> para calcular o lucro real. Sem eles não dá para saber quanto o carro
            custou hoje (combustível, manutenção, desgaste). Veja no hodômetro ou no resumo do app.
          </div>
        )}
        {preenchido && (
          <div className={`mt-4 rounded-xl px-4 py-3 ${rAtual.lucro >= settings.metaDia ? 'bg-green-500/10' : 'bg-amber-500/10'}`}>
            <p className="text-sm text-gray-300">
              Faturou <strong className="text-white">{fmt(rAtual.fat)}</strong>, o carro custou{' '}
              <strong className="text-red-400">{fmt(rAtual.custoCarro + rAtual.gastos)}</strong>
              {' → '}lucro real de{' '}
              <strong className={rAtual.lucro >= settings.metaDia ? 'text-green-400' : 'text-amber-400'}>{fmt(rAtual.lucro)}</strong>
              {rAtual.horas > 0 && <> ({fmt(rAtual.porHora)}/hora)</>}.
            </p>
            <p className="mt-1 text-xs text-gray-500">
              {rAtual.lucro >= settings.metaDia
                ? 'Meta do dia batida! 🎯'
                : `Faltaram ${fmt(settings.metaDia - rAtual.lucro)} para a meta.`}
            </p>
          </div>
        )}

        <div className="mt-4 flex items-center gap-3">
          <button onClick={salvar} disabled={!preenchido} className="rounded-xl bg-green-500 px-5 py-3 text-sm font-bold text-gray-950 hover:bg-green-400 disabled:opacity-40">
            Salvar dia
          </button>
          {status && <span className="text-xs text-gray-400">{status}</span>}
        </div>
      </section>

      {/* Semana */}
      <section className="rounded-2xl border border-gray-800 bg-gray-900 p-5">
        <div className="flex items-baseline justify-between">
          <h2 className="text-lg font-bold text-white">Esta semana</h2>
          <p className="text-xs text-gray-500">
            meta {fmt(metaSemana)} ({settings.diasSemana} dias){' '}
            <select value={settings.diasSemana} onChange={(e) => salvarSettings({ ...settings, diasSemana: Number(e.target.value) })} className="ml-1 rounded bg-gray-800 px-1 text-gray-300">
              {[3, 4, 5, 6, 7].map((n) => (
                <option key={n} value={n}>{n} dias</option>
              ))}
            </select>
          </p>
        </div>
        <div className="mt-3 h-3 overflow-hidden rounded-full bg-gray-800">
          <div className="h-full rounded-full bg-green-500 transition-all" style={{ width: `${pctSemana}%` }} />
        </div>
        <p className="mt-2 text-sm text-gray-300">
          <strong className="text-white">{fmt(rSemana.lucro)}</strong> de lucro real
          {rSemana.lucro < metaSemana ? <> · faltam <strong className="text-amber-400">{fmt(metaSemana - rSemana.lucro)}</strong></> : <> · <strong className="text-green-400">meta batida!</strong></>}
        </p>
        <div className="mt-4 grid grid-cols-2 gap-3 text-center sm:grid-cols-4">
          {[
            ['Faturamento', fmt(rSemana.fat)],
            ['Lucro/hora', fmt(rSemana.porHora)],
            ['Km rodados', `${rSemana.km.toLocaleString('pt-BR')} km`],
            ['Dias anotados', String(daSemana.length)],
          ].map(([k, v]) => (
            <div key={k} className="rounded-xl bg-gray-800/60 p-3">
              <p className="text-[11px] text-gray-500">{k}</p>
              <p className="text-sm font-bold text-white">{v}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Mês */}
      <section className="rounded-2xl border border-gray-800 bg-gray-900 p-5">
        <h2 className="text-lg font-bold text-white">Este mês</h2>
        <div className="mt-3 grid grid-cols-2 gap-3 text-center sm:grid-cols-4">
          {[
            ['Lucro real', fmt(rMes.lucro)],
            ['Faturamento', fmt(rMes.fat)],
            ['Custo do carro', fmt(rMes.custoCarro + rMes.gastos)],
            ['Lucro/hora', fmt(rMes.porHora)],
          ].map(([k, v]) => (
            <div key={k} className="rounded-xl bg-gray-800/60 p-3">
              <p className="text-[11px] text-gray-500">{k}</p>
              <p className="text-sm font-bold text-white">{v}</p>
            </div>
          ))}
        </div>
        {rMes.fat > 0 && (
          <p className="mt-3 text-xs text-gray-500">
            Por app: Uber {fmt(rMes.uber)} · 99 {fmt(rMes.noventaENove)} · Outros {fmt(rMes.outros)}
          </p>
        )}
      </section>

      {/* Histórico */}
      {entries.length > 0 && (
        <section className="rounded-2xl border border-gray-800 bg-gray-900 p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-white">Histórico</h2>
            <button onClick={exportarCSV} className="text-xs text-green-400 hover:underline">Exportar planilha (CSV)</button>
          </div>
          <ul className="mt-3 divide-y divide-gray-800">
            {entries.slice(0, 31).map((e) => {
              const r = resumo([e], custoKm);
              return (
                <li key={e.day} className="flex items-center justify-between gap-2 py-2 text-sm">
                  <button onClick={() => setDay(e.day)} className="text-left text-gray-300 hover:text-green-400">
                    <span className="capitalize text-gray-500">{diaSemana(e.day)}</span> {dataBR(e.day)}
                  </button>
                  <span className="text-gray-500">{fmt(r.fat)}</span>
                  <span className={r.lucro >= settings.metaDia ? 'text-green-400' : 'text-amber-400'}>{fmt(r.lucro)}</span>
                  <button onClick={() => apagarDia(e.day)} className="text-xs text-gray-600 hover:text-red-400" aria-label={`Apagar ${dataBR(e.day)}`}>
                    ✕
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {/* Conta */}
      <div className="text-center text-xs text-gray-600">
        {confirmarApagar ? (
          <>
            Apagar sua conta e todos os registros? Não dá para desfazer.{' '}
            <button onClick={apagarConta} className="text-red-400 underline">Sim, apagar tudo</button>{' '}
            <button onClick={() => setConfirmarApagar(false)} className="underline">Cancelar</button>
          </>
        ) : (
          <button onClick={() => setConfirmarApagar(true)} className="hover:text-red-400">Apagar minha conta e meus dados</button>
        )}
      </div>
    </div>
  );
}

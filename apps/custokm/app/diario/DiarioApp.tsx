'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { GOOGLE_CLIENT_ID } from '../data/auth';
import { custoPorKm } from '../lib/custo';
import { loadConfig } from '../lib/motoristaConfig';
import { InstallApp } from '../components/InstallApp';

// ── Tipos ──────────────────────────────────────────────────────────────────
interface Entry {
  day: string; // AAAA-MM-DD
  uber: number;
  noventaENove: number;
  outros: number;
  km: number; // opcional (0 = não informado)
  horas: number; // opcional
  gastos: number; // gasto total do dia (modo lucro)
  nota?: string;
}
type Modo = 'faturamento' | 'lucro';
interface Settings {
  modo: Modo;
  metaDia: number; // meta de faturamento ou de lucro, conforme o modo
  diasSemana: number;
  gastoDiario: number | null; // null = estimado pelo custo/km das calculadoras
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
  if (localStorage.getItem('ck_admin') === '1') return; // admin testando: não polui as métricas
  api('/api/event', { method: 'POST', body: JSON.stringify({ type }) }).catch(() => {});
}

function resumo(entries: Entry[]) {
  const fat = entries.reduce((s, e) => s + e.uber + e.noventaENove + e.outros, 0);
  const horas = entries.reduce((s, e) => s + e.horas, 0);
  const km = entries.reduce((s, e) => s + e.km, 0);
  const gastos = entries.reduce((s, e) => s + e.gastos, 0);
  const lucro = fat - gastos;
  return {
    fat,
    horas,
    km,
    gastos,
    lucro,
    fatHora: horas > 0 ? fat / horas : 0,
    lucroHora: horas > 0 ? lucro / horas : 0,
    uber: entries.reduce((s, e) => s + e.uber, 0),
    noventaENove: entries.reduce((s, e) => s + e.noventaENove, 0),
    outros: entries.reduce((s, e) => s + e.outros, 0),
  };
}

const inputClass =
  'w-full rounded-xl border border-gray-700 bg-gray-800 px-4 py-3 text-sm text-white focus:ring-2 focus:ring-green-500 focus:border-green-500 placeholder-gray-500';

function Tile({ k, v }: { k: string; v: string }) {
  return (
    <div className="rounded-xl bg-gray-800/60 p-3">
      <p className="text-[11px] text-gray-500">{k}</p>
      <p className="text-sm font-bold text-white">{v}</p>
    </div>
  );
}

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
            if (me.user?.admin) localStorage.setItem('ck_admin', '1');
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
  const [settings, setSettings] = useState<Settings>({ modo: 'faturamento', metaDia: 400, diasSemana: 6, gastoDiario: null });
  const [gastoEstimado, setGastoEstimado] = useState(180);
  const [status, setStatus] = useState<string | null>(null);
  const [confirmarApagar, setConfirmarApagar] = useState(false);
  const [emailAtivo, setEmailAtivo] = useState(false); // recurso configurado no servidor
  const [emailSemanal, setEmailSemanal] = useState(false); // preferência do usuário

  const [day, setDay] = useState(hojeBR());
  const vazio = { uber: '', noventaENove: '', outros: '', gasto: '', km: '', horas: '', nota: '' };
  const [f, setF] = useState(vazio);
  const set = (k: keyof typeof vazio) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setF((p) => ({ ...p, [k]: k === 'nota' ? e.target.value : e.target.value.replace(/[^0-9.,]/g, '') }));

  useEffect(() => {
    // Gasto diário estimado = custo/km das calculadoras × km/dia configurados (só um ponto de partida)
    const { config } = loadConfig();
    setGastoEstimado(Math.round(custoPorKm(config).total * (config.kmDia ?? 200)));
    if (!sessionStorage.getItem('ck_diario_view')) {
      sessionStorage.setItem('ck_diario_view', '1');
      track('diario_view');
    }
    api<{ user: User | null; emailSemanalAtivo?: boolean }>('/api/me')
      .then((r) => {
        setEmailAtivo(!!r.emailSemanalAtivo);
        if (r.user?.admin) localStorage.setItem('ck_admin', '1');
        setUser(r.user);
      })
      .catch(() => setUser(null));
  }, []);

  const carregar = useCallback(async () => {
    const r = await api<{ entries: Entry[]; settings: Partial<Settings> | null; emailSemanal?: boolean }>('/api/diario');
    setEntries(r.entries);
    setEmailSemanal(!!r.emailSemanal);
    if (r.settings) setSettings((s) => ({ ...s, ...r.settings, modo: r.settings?.modo === 'lucro' ? 'lucro' : 'faturamento' }));
  }, []);

  useEffect(() => {
    if (user) carregar().catch((e) => setStatus(e.message));
  }, [user, carregar]);

  const lucroMode = settings.modo === 'lucro';
  const gastoPadrao = settings.gastoDiario ?? gastoEstimado;

  // Preenche o formulário ao trocar de data (registro existente) ou com o gasto padrão
  useEffect(() => {
    const e = entries.find((x) => x.day === day);
    setF(
      e
        ? { uber: toStr(e.uber), noventaENove: toStr(e.noventaENove), outros: toStr(e.outros), gasto: toStr(e.gastos), km: toStr(e.km), horas: toStr(e.horas), nota: e.nota ?? '' }
        : { ...vazio, gasto: toStr(gastoPadrao) },
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [day, entries, gastoPadrao]);

  const atual: Entry = {
    day,
    uber: num(f.uber),
    noventaENove: num(f.noventaENove),
    outros: num(f.outros),
    gastos: lucroMode ? num(f.gasto) : 0,
    km: num(f.km),
    horas: num(f.horas),
    nota: f.nota || undefined,
  };
  const rAtual = resumo([atual]);
  const valorDoDia = lucroMode ? rAtual.lucro : rAtual.fat;
  const preenchido = rAtual.fat > 0;

  const semanaIni = inicioSemana(hojeBR());
  const mesIni = hojeBR().slice(0, 8) + '01';
  const daSemana = useMemo(() => entries.filter((e) => e.day >= semanaIni), [entries, semanaIni]);
  const doMes = useMemo(() => entries.filter((e) => e.day >= mesIni), [entries, mesIni]);
  const rSemana = resumo(daSemana);
  const rMes = resumo(doMes);
  const metaSemana = settings.metaDia * settings.diasSemana;
  const valorSemana = lucroMode ? rSemana.lucro : rSemana.fat;
  const pctSemana = metaSemana > 0 ? Math.min(100, Math.max(0, (valorSemana / metaSemana) * 100)) : 0;
  const palavra = lucroMode ? 'lucro' : 'faturamento';

  const salvarSettings = (s: Settings) => {
    setSettings(s);
    api('/api/diario/settings', { method: 'PUT', body: JSON.stringify(s) }).catch(() => {});
  };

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
      ['data', 'uber', '99', 'outros', 'faturamento', 'gasto_do_dia', 'lucro', 'km', 'horas', 'nota'],
      ...[...entries].reverse().map((e) => {
        const r = resumo([e]);
        return [e.day, e.uber, e.noventaENove, e.outros, r.fat, e.gastos, r.lucro.toFixed(2), e.km || '', e.horas || '', (e.nota ?? '').replace(/[;\n]/g, ' ')];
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

      <InstallApp />

      {/* Modo + meta */}
      <section className="rounded-2xl border border-gray-800 bg-gray-900 p-5">
        <div className="mb-4 inline-flex rounded-xl bg-gray-800 p-1 text-sm font-medium">
          {(['faturamento', 'lucro'] as Modo[]).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => salvarSettings({ ...settings, modo: m })}
              className={`rounded-lg px-4 py-2 transition-all ${settings.modo === m ? 'bg-green-500 text-gray-950' : 'text-gray-400'}`}
            >
              {m === 'faturamento' ? 'Faturamento' : 'Lucro real'}
            </button>
          ))}
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="d-meta" className="mb-1 block text-sm font-medium text-gray-300">Meta de {palavra} por dia</label>
            <input id="d-meta" type="number" min={0} step={10} value={settings.metaDia} onChange={(e) => salvarSettings({ ...settings, metaDia: Number(e.target.value) })} className={inputClass} />
          </div>
          {lucroMode && (
            <div>
              <label htmlFor="d-gastopadrao" className="mb-1 block text-sm font-medium text-gray-300">Meu gasto por dia</label>
              <input id="d-gastopadrao" type="number" min={0} step={5} value={gastoPadrao} onChange={(e) => salvarSettings({ ...settings, gastoDiario: Number(e.target.value) })} className={inputClass} />
              <p className="mt-1 text-[11px] text-gray-500">
                Combustível, carro e alimentação. Vem preenchido todo dia — edite quando for diferente.
                {settings.gastoDiario == null && <> Estimado pelo seu <a href="/calculadoras/custo-km" className="underline hover:text-green-400">custo por km</a>.</>}
              </p>
            </div>
          )}
        </div>
        {lucroMode && (
          <p className="mt-3 text-sm text-gray-400">
            Para lucrar <strong className="text-white">{fmt(settings.metaDia)}</strong> fature cerca de{' '}
            <strong className="text-green-400">{fmt(settings.metaDia + gastoPadrao)}</strong> por dia.
          </p>
        )}
      </section>

      {/* Anotar o dia */}
      <section className="rounded-2xl border border-gray-800 bg-gray-900 p-5">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-white">Anotar o dia</h2>
          <input type="date" value={day} max={hojeBR()} onChange={(e) => setDay(e.target.value || hojeBR())} className="rounded-xl border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-white" />
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div>
            <label htmlFor="d-uber" className="mb-1 block text-xs font-medium text-gray-300">Uber (R$)</label>
            <input id="d-uber" inputMode="decimal" value={f.uber} onChange={set('uber')} placeholder="0" className={inputClass} />
          </div>
          <div>
            <label htmlFor="d-99" className="mb-1 block text-xs font-medium text-gray-300">99 (R$)</label>
            <input id="d-99" inputMode="decimal" value={f.noventaENove} onChange={set('noventaENove')} placeholder="0" className={inputClass} />
          </div>
          <div>
            <label htmlFor="d-outros" className="mb-1 block text-xs font-medium text-gray-300">Outros (R$)</label>
            <input id="d-outros" inputMode="decimal" value={f.outros} onChange={set('outros')} placeholder="0" className={inputClass} />
          </div>
        </div>
        {lucroMode && (
          <div className="mt-3">
            <label htmlFor="d-gasto" className="mb-1 block text-xs font-medium text-gray-300">Gasto do dia (R$)</label>
            <input id="d-gasto" inputMode="decimal" value={f.gasto} onChange={set('gasto')} placeholder="0" className={inputClass} />
          </div>
        )}
        <details className="group mt-3">
          <summary className="cursor-pointer list-none text-xs text-gray-500 hover:text-green-400">+ Mais detalhes (horas, km, anotação)</summary>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="d-horas" className="mb-1 block text-xs font-medium text-gray-300">Horas online</label>
              <input id="d-horas" inputMode="decimal" value={f.horas} onChange={set('horas')} placeholder="opcional" className={inputClass} />
            </div>
            <div>
              <label htmlFor="d-km" className="mb-1 block text-xs font-medium text-gray-300">Km rodados</label>
              <input id="d-km" inputMode="decimal" value={f.km} onChange={set('km')} placeholder="opcional" className={inputClass} />
            </div>
            <input value={f.nota} onChange={set('nota')} maxLength={280} placeholder="Anotação: dia de chuva, dinâmica alta…" className={`${inputClass} col-span-2`} />
          </div>
        </details>

        {preenchido && (
          <div className={`mt-4 rounded-xl px-4 py-3 ${valorDoDia >= settings.metaDia ? 'bg-green-500/10' : 'bg-amber-500/10'}`}>
            <p className="text-sm text-gray-300">
              {lucroMode ? (
                <>
                  Faturou <strong className="text-white">{fmt(rAtual.fat)}</strong> − gasto{' '}
                  <strong className="text-red-400">{fmt(rAtual.gastos)}</strong> = lucro de{' '}
                  <strong className={valorDoDia >= settings.metaDia ? 'text-green-400' : 'text-amber-400'}>{fmt(rAtual.lucro)}</strong>
                </>
              ) : (
                <>
                  Faturamento do dia:{' '}
                  <strong className={valorDoDia >= settings.metaDia ? 'text-green-400' : 'text-amber-400'}>{fmt(rAtual.fat)}</strong>
                </>
              )}
              {rAtual.horas > 0 && <> ({fmt(lucroMode ? rAtual.lucroHora : rAtual.fatHora)}/hora)</>}.
            </p>
            <p className="mt-1 text-xs text-gray-500">
              {valorDoDia >= settings.metaDia ? 'Meta do dia batida! 🎯' : `Faltaram ${fmt(settings.metaDia - valorDoDia)} para a meta.`}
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
            meta {fmt(metaSemana)}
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
          <strong className="text-white">{fmt(valorSemana)}</strong> de {palavra}
          {valorSemana < metaSemana ? <> · faltam <strong className="text-amber-400">{fmt(metaSemana - valorSemana)}</strong></> : <> · <strong className="text-green-400">meta batida!</strong></>}
        </p>
        <div className="mt-4 grid grid-cols-3 gap-3 text-center">
          {lucroMode ? (
            <>
              <Tile k="Faturamento" v={fmt(rSemana.fat)} />
              <Tile k="Gastos" v={fmt(rSemana.gastos)} />
            </>
          ) : (
            <Tile k="Por hora" v={rSemana.horas > 0 ? fmt(rSemana.fatHora) : '—'} />
          )}
          <Tile k="Dias anotados" v={String(daSemana.length)} />
          {!lucroMode && <Tile k="Média por dia" v={daSemana.length ? fmt(rSemana.fat / daSemana.length) : '—'} />}
        </div>
      </section>

      {/* Mês */}
      <section className="rounded-2xl border border-gray-800 bg-gray-900 p-5">
        <h2 className="text-lg font-bold text-white">Este mês</h2>
        <div className="mt-3 grid grid-cols-3 gap-3 text-center">
          <Tile k="Faturamento" v={fmt(rMes.fat)} />
          {lucroMode ? <Tile k="Lucro" v={fmt(rMes.lucro)} /> : <Tile k="Dias anotados" v={String(doMes.length)} />}
          <Tile k={lucroMode ? 'Lucro/hora' : 'Por hora'} v={rMes.horas > 0 ? fmt(lucroMode ? rMes.lucroHora : rMes.fatHora) : '—'} />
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
              const r = resumo([e]);
              const v = lucroMode ? r.lucro : r.fat;
              return (
                <li key={e.day} className="flex items-center justify-between gap-2 py-2 text-sm">
                  <button onClick={() => setDay(e.day)} className="text-left text-gray-300 hover:text-green-400">
                    <span className="capitalize text-gray-500">{diaSemana(e.day)}</span> {dataBR(e.day)}
                  </button>
                  {lucroMode && <span className="text-gray-500">{fmt(r.fat)}</span>}
                  <span className={v >= settings.metaDia ? 'text-green-400' : 'text-amber-400'}>{fmt(v)}</span>
                  <button onClick={() => apagarDia(e.day)} className="text-xs text-gray-600 hover:text-red-400" aria-label={`Apagar ${dataBR(e.day)}`}>
                    ✕
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {emailAtivo && (
        <label className="flex items-center justify-between gap-3 rounded-2xl border border-gray-800 bg-gray-900 p-4 text-sm text-gray-300">
          <span>
            <strong className="text-white">Resumo semanal por e-mail</strong>
            <span className="block text-xs text-gray-500">Toda segunda: quanto você fez na semana e quanto faltou para a meta.</span>
          </span>
          <input
            type="checkbox"
            checked={emailSemanal}
            onChange={(e) => {
              setEmailSemanal(e.target.checked);
              api('/api/diario/email', { method: 'PUT', body: JSON.stringify({ weekly: e.target.checked }) }).catch(() => setEmailSemanal(!e.target.checked));
            }}
            className="h-5 w-5 accent-green-500"
          />
        </label>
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

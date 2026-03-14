'use client';

import { useState, useEffect } from 'react';

// ===== Banco Central do Brasil API (live rates) =====
const BCB_API = 'https://api.bcb.gov.br/dados/serie/bcdata.sgs';
const SERIES = {
  selic: 432,    // Taxa Selic meta (% a.a.)
  cdi: 4189,     // CDI anualizado (% a.a.)
  ipca: 13522,   // IPCA acumulado 12 meses (% a.a.)
  tr: 226,       // Taxa Referencial (% a.m.)
} as const;

// ===== Tax brackets (updated annually, hardcoded with version) =====
// Last updated: March 2025 (valid for 2025 tax year)
export const TAX_VERSION = '2025';

export const INSS_BRACKETS = [
  { min: 0, max: 1518.0, rate: 0.075 },
  { min: 1518.01, max: 2793.88, rate: 0.09 },
  { min: 2793.89, max: 5585.89, rate: 0.12 },
  { min: 5585.9, max: 7786.02, rate: 0.14 },
] as const;

export const INSS_TETO = 7786.02;

export const IR_BRACKETS = [
  { max: 2259.2, rate: 0, deduction: 0, label: 'Isento' },
  { max: 2826.65, rate: 0.075, deduction: 169.44, label: '7,5%' },
  { max: 3751.05, rate: 0.15, deduction: 381.44, label: '15%' },
  { max: 4664.68, rate: 0.225, deduction: 662.77, label: '22,5%' },
  { max: Infinity, rate: 0.275, deduction: 896.0, label: '27,5%' },
] as const;

export const IR_DEDUCAO_DEPENDENTE = 189.59;

export const SALARIO_MINIMO = 1518.0;

export const SIMPLES_ANEXO_III = [
  { teto: 180000, aliq: 0.06, deduc: 0 },
  { teto: 360000, aliq: 0.112, deduc: 9360 },
  { teto: 720000, aliq: 0.135, deduc: 17640 },
  { teto: 1800000, aliq: 0.16, deduc: 35640 },
  { teto: 3600000, aliq: 0.21, deduc: 125640 },
  { teto: 4800000, aliq: 0.33, deduc: 648000 },
] as const;

export const SIMPLES_ANEXO_V = [
  { teto: 180000, aliq: 0.155, deduc: 0 },
  { teto: 360000, aliq: 0.18, deduc: 4500 },
  { teto: 720000, aliq: 0.195, deduc: 9900 },
  { teto: 1800000, aliq: 0.205, deduc: 17100 },
  { teto: 3600000, aliq: 0.23, deduc: 62100 },
  { teto: 4800000, aliq: 0.305, deduc: 540000 },
] as const;

// ===== Calculation helpers =====
export function calcINSS(bruto: number): number {
  let total = 0;
  let anterior = 0;
  for (const f of INSS_BRACKETS) {
    if (bruto <= anterior) break;
    const base = Math.min(bruto, f.max) - anterior;
    total += base * f.rate;
    anterior = f.max;
  }
  return total;
}

export function calcIRRF(baseCalculo: number): number {
  if (baseCalculo <= 0) return 0;
  for (const f of IR_BRACKETS) {
    if (baseCalculo <= f.max) {
      return Math.max(0, baseCalculo * f.rate - f.deduction);
    }
  }
  return 0;
}

export function calcSimplesNacional(
  faturamentoMensal: number,
  anexo: typeof SIMPLES_ANEXO_III | typeof SIMPLES_ANEXO_V
) {
  const rbt12 = faturamentoMensal * 12;
  for (const f of anexo) {
    if (rbt12 <= f.teto) {
      const efetiva = (rbt12 * f.aliq - f.deduc) / rbt12;
      return { aliquotaEfetiva: efetiva, imposto: faturamentoMensal * efetiva };
    }
  }
  const last = anexo[anexo.length - 1];
  return { aliquotaEfetiva: last.aliq, imposto: faturamentoMensal * last.aliq };
}

// ===== Live rates from BCB API =====
export interface LiveRates {
  selic: number;
  cdi: number;
  ipca: number;
  tr: number;
  poupanca: number;
  fgtsYield: number;
  loading: boolean;
  error: boolean;
}

const FALLBACK: Omit<LiveRates, 'loading' | 'error'> = {
  selic: 15.0,
  cdi: 14.9,
  ipca: 3.81,
  tr: 0.09,
  poupanca: 7.03,
  fgtsYield: 4.08,
};

const CACHE_KEY = 'brazil-rates-v2';
const CACHE_TTL = 6 * 60 * 60 * 1000;

async function fetchSeries(id: number): Promise<number | null> {
  try {
    const res = await fetch(`${BCB_API}.${id}/dados/ultimos/1?formato=json`, {
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return null;
    const data = await res.json();
    return Array.isArray(data) && data.length > 0
      ? parseFloat(data[0].valor.replace(',', '.'))
      : null;
  } catch {
    return null;
  }
}

function calcPoupanca(selic: number, trMensal: number): number {
  const trAnual = (Math.pow(1 + trMensal / 100, 12) - 1) * 100;
  if (selic > 8.5) {
    return (Math.pow(1.005, 12) - 1) * 100 + trAnual;
  }
  return selic * 0.7 + trAnual;
}

export function useBrazilRates(): LiveRates {
  const [rates, setRates] = useState<LiveRates>({ ...FALLBACK, loading: true, error: false });

  useEffect(() => {
    try {
      const cached = localStorage.getItem(CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Date.now() - parsed.ts < CACHE_TTL) {
          setRates({ ...parsed.rates, loading: false, error: false });
          return;
        }
      }
    } catch { /* ignore */ }

    (async () => {
      const [selic, cdi, ipca, tr] = await Promise.all([
        fetchSeries(SERIES.selic),
        fetchSeries(SERIES.cdi),
        fetchSeries(SERIES.ipca),
        fetchSeries(SERIES.tr),
      ]);

      if (selic === null && cdi === null) {
        setRates(prev => ({ ...prev, loading: false, error: true }));
        return;
      }

      const s = selic ?? FALLBACK.selic;
      const c = cdi ?? FALLBACK.cdi;
      const i = ipca ?? FALLBACK.ipca;
      const t = tr ?? FALLBACK.tr;
      const p = parseFloat(calcPoupanca(s, t).toFixed(2));
      const f = parseFloat(((Math.pow(1 + t / 100, 12) - 1) * 100 + 3).toFixed(2));

      const newRates = { selic: s, cdi: c, ipca: i, tr: t, poupanca: p, fgtsYield: f };

      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify({ rates: newRates, ts: Date.now() }));
      } catch { /* ignore */ }

      setRates({ ...newRates, loading: false, error: false });
    })();
  }, []);

  return rates;
}

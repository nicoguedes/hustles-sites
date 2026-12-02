'use client';

import { useEffect, useState } from 'react';
import buildRates from './brazil-rates.json';

// Brazilian reference rates (Selic, CDI, IPCA, TR, poupança, FGTS).
// Initial values come from app/data/brazil-rates.json, generated at build time by
// scripts/fetch-brazil-rates.mjs, so server and client render the same numbers (no hydration
// mismatch) and the page never falls back to stale hard-coded values. After mount, the browser
// refreshes them from the Banco Central SGS API (CORS enabled), cached in localStorage for 6h.

export interface BrazilRates {
  selic: number;
  cdi: number;
  ipca: number;
  tr: number;
  poupanca: number;
  fgtsYield: number;
  /** true while the live refresh is pending (initial values are already usable) */
  loading: boolean;
}

const BCB_API = 'https://api.bcb.gov.br/dados/serie/bcdata.sgs';
const SERIES = { selic: 432, cdi: 4189, ipca: 13522, tr: 226 } as const;
const CACHE_KEY = 'calcfree-brazil-rates-v1';
const CACHE_TTL = 6 * 60 * 60 * 1000;

const INITIAL: Omit<BrazilRates, 'loading'> = {
  selic: buildRates.selic,
  cdi: buildRates.cdi,
  ipca: buildRates.ipca,
  tr: buildRates.tr,
  poupanca: buildRates.poupanca,
  fgtsYield: buildRates.fgtsYield,
};

async function fetchSeries(id: number): Promise<number | null> {
  try {
    const res = await fetch(`${BCB_API}.${id}/dados/ultimos/2?formato=json`, { signal: AbortSignal.timeout(5000) });
    if (!res.ok) return null;
    const data: { data: string; valor: string }[] = await res.json();
    if (!Array.isArray(data) || data.length === 0) return null;
    const key = (d: { data: string }) => d.data.split('/').reverse().join('');
    const latest = [...data].sort((a, b) => key(a).localeCompare(key(b))).pop()!;
    const v = parseFloat(String(latest.valor).replace(',', '.'));
    return Number.isFinite(v) ? v : null;
  } catch {
    return null;
  }
}

function round2(v: number) {
  return Math.round(v * 100) / 100;
}

function derive(selic: number, cdi: number, ipca: number, tr: number): Omit<BrazilRates, 'loading'> {
  const trAnual = (Math.pow(1 + tr / 100, 12) - 1) * 100;
  const poupanca = selic > 8.5 ? (Math.pow(1.005, 12) - 1) * 100 + trAnual : selic * 0.7 + trAnual;
  return { selic, cdi, ipca, tr, poupanca: round2(poupanca), fgtsYield: round2(trAnual + 3) };
}

export function useBrazilRates(): BrazilRates {
  const [rates, setRates] = useState<BrazilRates>({ ...INITIAL, loading: true });

  useEffect(() => {
    let cancelled = false;
    try {
      const cached = localStorage.getItem(CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Date.now() - parsed.ts < CACHE_TTL) {
          setRates({ ...parsed.rates, loading: false });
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
      if (cancelled) return;
      if (selic === null && cdi === null) {
        setRates((prev) => ({ ...prev, loading: false }));
        return;
      }
      const next = derive(selic ?? INITIAL.selic, cdi ?? INITIAL.cdi, ipca ?? INITIAL.ipca, tr ?? INITIAL.tr);
      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify({ rates: next, ts: Date.now() }));
      } catch { /* ignore */ }
      setRates({ ...next, loading: false });
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  return rates;
}

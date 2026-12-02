#!/usr/bin/env node
// Fetches Brazilian reference rates from the Banco Central do Brasil SGS API at build time
// and writes app/data/brazil-rates.json (fallback/initial values for the PT-BR calculators:
// juros compostos, FGTS). The browser still refreshes them live from the same API (CORS enabled).
//
// API (free, no key, verified 2026-12-02):
//   https://api.bcb.gov.br/dados/serie/bcdata.sgs.<code>/dados/ultimos/2?formato=json
//   (ultimos/2 instead of ultimos/1: the BCB edge sometimes answers 304 with an empty body for
//   ultimos/1 on series 226; we take the most recent entry.)
//   432   = Meta Selic (% a.a.)
//   4189  = CDI acumulado no mês anualizado base 252 (% a.a.)
//   13522 = IPCA acumulado em 12 meses (%)
//   226   = TR (% a.m.)
// Runs automatically as `prebuild`. If the API fails, the existing JSON is kept.

import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, '..', 'app', 'data', 'brazil-rates.json');
const SERIES = { selic: 432, cdi: 4189, ipca: 13522, tr: 226 };

async function fetchSeries(code) {
  const url = `https://api.bcb.gov.br/dados/serie/bcdata.sgs.${code}/dados/ultimos/2?formato=json`;
  const res = await fetch(url, {
    headers: { 'User-Agent': 'CalcFreeBuild/1.0', Accept: 'application/json' },
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} for series ${code}`);
  const data = await res.json();
  // The API does not always return entries in chronological order: pick the latest date (dd/mm/yyyy).
  const key = (d) => String(d?.data ?? '').split('/').reverse().join('');
  const last = Array.isArray(data) && data.length ? [...data].sort((a, b) => key(a).localeCompare(key(b))).pop() : null;
  const v = last ? parseFloat(String(last.valor).replace(',', '.')) : NaN;
  if (!Number.isFinite(v)) throw new Error(`Invalid value for series ${code}`);
  return { value: v, date: last.data };
}

// Same rules as @hustles/ui calcPoupanca: Selic > 8.5% → 0.5% a.m. + TR; otherwise 70% of Selic + TR.
function poupanca(selic, trMensal) {
  const trAnual = (Math.pow(1 + trMensal / 100, 12) - 1) * 100;
  return selic > 8.5 ? (Math.pow(1.005, 12) - 1) * 100 + trAnual : selic * 0.7 + trAnual;
}

async function main() {
  const out = {};
  const dates = {};
  const previous = existsSync(OUT) ? JSON.parse(readFileSync(OUT, 'utf8')) : null;
  let fetched = 0;
  for (const [key, code] of Object.entries(SERIES)) {
    try {
      const r = await fetchSeries(code);
      out[key] = r.value;
      dates[key] = r.date;
      fetched++;
    } catch (e) {
      // Keep the previous value for this series if we have one.
      if (previous && Number.isFinite(previous[key])) {
        console.warn(`[brazil-rates] ${e.message}; keeping previous ${key}=${previous[key]}`);
        out[key] = previous[key];
        dates[key] = previous.dates?.[key] ?? null;
      } else {
        throw e;
      }
    }
  }
  if (fetched === 0) throw new Error('No series could be fetched');
  const round = (v) => Math.round(v * 100) / 100;
  const data = {
    source: 'Banco Central do Brasil — SGS',
    fetchedAt: new Date().toISOString(),
    dates,
    selic: out.selic,
    cdi: out.cdi,
    ipca: out.ipca,
    tr: out.tr,
    poupanca: round(poupanca(out.selic, out.tr)),
    // FGTS: 3% a.a. + TR
    fgtsYield: round((Math.pow(1 + out.tr / 100, 12) - 1) * 100 + 3),
  };
  writeFileSync(OUT, JSON.stringify(data, null, 2) + '\n');
  console.log(`[brazil-rates] Wrote ${OUT} (Selic ${data.selic}%, CDI ${data.cdi}%, IPCA ${data.ipca}%)`);
}

main().catch((e) => {
  console.warn(`[brazil-rates] ${e.message}`);
  if (existsSync(OUT)) {
    try { JSON.parse(readFileSync(OUT, 'utf8')); console.warn('[brazil-rates] Keeping existing JSON.'); process.exit(0); } catch { /* fallthrough */ }
  }
  process.exit(1);
});

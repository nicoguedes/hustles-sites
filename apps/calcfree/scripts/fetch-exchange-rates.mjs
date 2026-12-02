#!/usr/bin/env node
// Fetches reference exchange rates (base USD) at build time and writes
// app/data/exchange-rates.json, used by the Currency Converter as its default/fallback.
//
// Sources (free, no API key, verified 2026-12-02):
//   1. Frankfurter (European Central Bank reference rates): https://api.frankfurter.dev/v1/latest?base=USD
//   2. ExchangeRate-API open access (covers ARS/CLP, which the ECB does not publish):
//      https://open.er-api.com/v6/latest/USD
// Runs automatically as `prebuild`. If every source fails, the existing JSON is kept.

import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, '..', 'app', 'data', 'exchange-rates.json');

// Currencies offered by the converter (keep in sync with CurrencyConverter.tsx).
const CURRENCIES = [
  'USD', 'EUR', 'GBP', 'JPY', 'CHF', 'CAD', 'AUD', 'BRL', 'MXN', 'CNY',
  'INR', 'KRW', 'SEK', 'NOK', 'DKK', 'PLN', 'TRY', 'ZAR', 'ARS', 'CLP',
];

async function getJSON(url) {
  const res = await fetch(url, {
    headers: { 'User-Agent': 'CalcFreeBuild/1.0', Accept: 'application/json' },
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return res.json();
}

async function main() {
  const rates = { USD: 1 };
  const sources = [];
  let date = null;

  try {
    const ecb = await getJSON('https://api.frankfurter.dev/v1/latest?base=USD');
    for (const c of CURRENCIES) {
      const v = ecb?.rates?.[c];
      if (typeof v === 'number' && v > 0) rates[c] = v;
    }
    date = ecb.date;
    sources.push('European Central Bank (via Frankfurter)');
  } catch (e) {
    console.warn(`[exchange-rates] Frankfurter failed: ${e.message}`);
  }

  const missing = CURRENCIES.filter((c) => !(c in rates));
  if (missing.length) {
    try {
      const er = await getJSON('https://open.er-api.com/v6/latest/USD');
      if (er?.result !== 'success') throw new Error('unexpected payload');
      for (const c of missing) {
        const v = er.rates?.[c];
        if (typeof v === 'number' && v > 0) rates[c] = v;
      }
      if (!date && er.time_last_update_unix) {
        date = new Date(er.time_last_update_unix * 1000).toISOString().slice(0, 10);
      }
      sources.push('ExchangeRate-API (open.er-api.com)');
    } catch (e) {
      console.warn(`[exchange-rates] open.er-api failed: ${e.message}`);
    }
  }

  const stillMissing = CURRENCIES.filter((c) => !(c in rates));
  if (stillMissing.length) {
    if (existsSync(OUT)) {
      console.warn(`[exchange-rates] Missing ${stillMissing.join(', ')}; keeping existing ${OUT}`);
      return;
    }
    throw new Error(`Missing rates for ${stillMissing.join(', ')} and no existing JSON`);
  }

  const ordered = Object.fromEntries(CURRENCIES.map((c) => [c, rates[c]]));
  const data = { base: 'USD', date, sources, fetchedAt: new Date().toISOString(), rates: ordered };
  writeFileSync(OUT, JSON.stringify(data, null, 2) + '\n');
  console.log(`[exchange-rates] Wrote ${OUT} (rates of ${date})`);
}

main().catch((e) => {
  console.warn(`[exchange-rates] ${e.message}`);
  if (existsSync(OUT)) {
    try { JSON.parse(readFileSync(OUT, 'utf8')); console.warn('[exchange-rates] Keeping existing JSON.'); process.exit(0); } catch { /* fallthrough */ }
  }
  process.exit(1);
});

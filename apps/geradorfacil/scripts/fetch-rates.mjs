#!/usr/bin/env node
// Busca Selic, CDI e IPCA no SGS do Banco Central (API pública, sem chave) e grava
// app/data/rates.json. Usado nos textos da calculadora de juros compostos.
//
// Séries SGS:
//   432   — Meta Selic definida pelo Copom (% a.a.)
//   4189  — Taxa de juros Selic acumulada no mês anualizada base 252 (≈ CDI, % a.a.)
//   13522 — IPCA acumulado em 12 meses (%)
// Endpoint: https://api.bcb.gov.br/dados/serie/bcdata.sgs.{serie}/dados/ultimos/1?formato=json
//
// Roda no `prebuild`. Em caso de falha (rede, API fora do ar, resposta inválida), mantém o
// JSON existente e sai com código 0 para não quebrar o build.

import { writeFileSync, readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, '..', 'app', 'data', 'rates.json');
const BASE = 'https://api.bcb.gov.br/dados/serie/bcdata.sgs';
const SERIES = { selic: 432, cdi: 4189, ipca: 13522 };

async function fetchSerie(code) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 15000);
  try {
    const res = await fetch(`${BASE}.${code}/dados/ultimos/1?formato=json`, {
      signal: ctrl.signal,
      headers: { Accept: 'application/json', 'User-Agent': 'GeradorFacilBuild/1.0' },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status} (série ${code})`);
    const data = await res.json();
    const last = Array.isArray(data) ? data[data.length - 1] : null;
    const valor = last ? parseFloat(String(last.valor).replace(',', '.')) : NaN;
    if (!Number.isFinite(valor) || valor < -50 || valor > 100) {
      throw new Error(`valor inválido para série ${code}: ${JSON.stringify(last)}`);
    }
    // "dd/mm/aaaa" → "aaaa-mm-dd"
    const data_ref = String(last.data).split('/').reverse().join('-');
    return { valor, data: data_ref };
  } finally {
    clearTimeout(timer);
  }
}

async function main() {
  try {
    const entries = await Promise.all(
      Object.entries(SERIES).map(async ([key, code]) => [key, { ...(await fetchSerie(code)), serie: code }])
    );
    const json = {
      fonte: 'Banco Central do Brasil — SGS (api.bcb.gov.br)',
      atualizadoEm: new Date().toISOString().slice(0, 10),
      ...Object.fromEntries(entries),
    };
    writeFileSync(OUT, JSON.stringify(json, null, 2) + '\n');
    console.log(`[fetch-rates] OK: Selic ${json.selic.valor}% · CDI ${json.cdi.valor}% · IPCA ${json.ipca.valor}%`);
  } catch (err) {
    const keep = existsSync(OUT) ? ` Mantendo ${OUT} (${JSON.parse(readFileSync(OUT, 'utf8')).atualizadoEm}).` : '';
    console.warn(`[fetch-rates] Falha ao buscar taxas: ${err.message}.${keep}`);
  }
}

main();

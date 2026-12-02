#!/usr/bin/env node
// Busca as taxas de referência do Banco Central (SGS — Sistema Gerenciador de Séries Temporais)
// e grava app/data/rates.json. Roda automaticamente no `prebuild`.
//
// API pública, sem chave:
//   https://api.bcb.gov.br/dados/serie/bcdata.sgs.<código>/dados?formato=json&dataInicial=DD/MM/AAAA
// (usamos o intervalo em vez de /dados/ultimos/1 porque esse endpoint responde 304/vazio
//  de forma intermitente para as séries diárias com data-fim, como TR e poupança)
// Séries usadas:
//   432   Meta Selic definida pelo Copom (% a.a.)
//   4389  CDI anualizado base 252 (% a.a.)
//   13522 IPCA acumulado em 12 meses (%)
//   433   IPCA mensal (%)
//   226   TR mensal (% a.m.)
//   195   Rendimento da poupança, depósitos a partir de 04/05/2012 (% a.m.)
//
// Se uma série falhar, mantém o valor anterior daquela série; se todas falharem
// (ou a rede estiver fora), mantém o JSON existente sem alterá-lo.

import { writeFileSync, readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, '..', 'app', 'data', 'rates.json');
const BASE = 'https://api.bcb.gov.br/dados/serie/bcdata.sgs';

// ~13 meses para trás garante ao menos um ponto das séries mensais (IPCA sai com defasagem)
const START = new Date(Date.now() - 400 * 864e5).toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo' });

const SERIES = {
  selic: 432,
  cdi: 4389,
  ipca12m: 13522,
  ipcaMensal: 433,
  trMensal: 226,
  poupancaMensal: 195,
};

function parseBR(s) {
  const v = parseFloat(String(s).replace(',', '.'));
  return Number.isFinite(v) ? v : null;
}

async function fetchSeries(code, attempts = 3) {
  for (let i = 1; i <= attempts; i++) {
    try {
      const res = await fetch(`${BASE}.${code}/dados?formato=json&dataInicial=${START}`, {
        headers: { Accept: 'application/json' },
        signal: AbortSignal.timeout(15000),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const text = await res.text();
      if (!text.trim()) throw new Error('resposta vazia');
      const data = JSON.parse(text);
      if (!Array.isArray(data) || !data.length) throw new Error('sem dados');
      // datas no formato DD/MM/AAAA → AAAA-MM-DD; pega o registro mais recente
      const iso = (d) => (d ? String(d).split('/').reverse().join('-') : '');
      const last = data
        .map((r) => ({ date: iso(r.data), end: iso(r.dataFim), valor: parseBR(r.valor) }))
        .filter((r) => r.valor !== null)
        .sort((a, b) => (a.date + a.end < b.date + b.end ? -1 : 1))
        .pop();
      if (!last) throw new Error('valor inválido');
      return { valor: last.valor, date: last.date };
    } catch (err) {
      if (i === attempts) {
        console.warn(`[rates] série ${code} falhou: ${err.message}`);
        return null;
      }
      await new Promise((r) => setTimeout(r, 1000 * i));
    }
  }
  return null;
}

async function main() {
  const current = existsSync(OUT) ? JSON.parse(readFileSync(OUT, 'utf8')) : null;

  const entries = await Promise.all(
    Object.entries(SERIES).map(async ([key, code]) => [key, await fetchSeries(code)]),
  );

  const ok = entries.filter(([, v]) => v !== null);
  if (!ok.length) throw new Error('nenhuma série retornou dados');

  const series = { ...(current?.series ?? {}) };
  for (const [key, v] of ok) series[key] = { code: SERIES[key], ...v };

  for (const key of Object.keys(SERIES)) {
    if (!series[key]) throw new Error(`série ${key} sem valor atual nem anterior`);
  }

  // Poupança anualizada a partir do rendimento mensal oficial (série 195)
  const poupancaAnual =
    Math.round((Math.pow(1 + series.poupancaMensal.valor / 100, 12) - 1) * 10000) / 100;

  const data = {
    source: 'Banco Central do Brasil — SGS (api.bcb.gov.br)',
    fetchedAt: new Date().toISOString(),
    selic: series.selic.valor,
    cdi: series.cdi.valor,
    ipca12m: series.ipca12m.valor,
    poupancaAnual,
    series,
  };

  writeFileSync(OUT, JSON.stringify(data, null, 2) + '\n');
  console.log(
    `[rates] Selic ${data.selic}% · CDI ${data.cdi}% · IPCA 12m ${data.ipca12m}% · Poupança ${poupancaAnual}% a.a.` +
      (ok.length < entries.length ? ` (${entries.length - ok.length} série(s) mantida(s) do JSON anterior)` : ''),
  );
}

main().catch((err) => {
  if (existsSync(OUT)) {
    console.warn(`[rates] falha ao atualizar (${err.message}) — usando JSON existente`);
  } else {
    console.error(`[rates] falha e sem JSON de fallback: ${err.message}`);
    process.exit(1);
  }
});

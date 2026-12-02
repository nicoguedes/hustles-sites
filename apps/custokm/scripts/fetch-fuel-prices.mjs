#!/usr/bin/env node
// Busca os preços médios de combustível da ANP (Levantamento de Preços de Combustíveis,
// dados abertos mensais) e grava app/data/fuel-prices.json com a média por estado e Brasil.
//
// Fonte: https://www.gov.br/anp/pt-br/centrais-de-conteudo/dados-abertos/serie-historica-de-precos-de-combustiveis
// Roda automaticamente no `prebuild`. Se a ANP estiver fora do ar, mantém o JSON existente.

import { writeFileSync, readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, '..', 'app', 'data', 'fuel-prices.json');
const INDEX_URL =
  'https://www.gov.br/anp/pt-br/centrais-de-conteudo/dados-abertos/serie-historica-de-precos-de-combustiveis';
const UA = 'Mozilla/5.0 (compatible; CustoKmBuild/1.0)';
const MAX_AGE_DAYS = 7; // não rebaixa se o JSON local foi gerado há menos de 7 dias

// Produto na planilha ANP → chave no JSON
const PRODUCTS = { GASOLINA: 'gasolina', ETANOL: 'etanol', GNV: 'gnv' };

async function get(url) {
  const res = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res;
}

function byMonth(links, kind) {
  // Ex.: .../dsan/2026/10-gasolina-etanol.csv ou .../dsan/2026/09-dados-abertos-precos-2026-09-gasolina-etanol.csv
  const re = new RegExp(`/dsan/(\\d{4})/(\\d{2})-[^"]*${kind}\\.csv$`);
  return links
    .map((u) => ({ u, m: u.match(re) }))
    .filter((x) => x.m)
    .map((x) => ({ url: x.u, key: `${x.m[1]}-${x.m[2]}` }))
    .sort((a, b) => (a.key < b.key ? 1 : -1));
}

function averages(acc) {
  const states = {};
  for (const [uf, prods] of Object.entries(acc.sum)) {
    states[uf] = {};
    for (const [k, [s, n]] of Object.entries(prods)) states[uf][k] = Math.round((s / n) * 100) / 100;
  }
  return states;
}

async function monthData(ge, dg) {
  const acc = { sum: {}, maxDate: null };
  for (const f of [ge, dg].filter(Boolean)) {
    console.log(`[fuel] baixando ${f.url}`);
    aggregate(await (await get(f.url)).text(), acc);
  }
  return { states: averages(acc), lastCollection: acc.maxDate };
}

function aggregate(csv, acc) {
  const lines = csv.replace(/^﻿/, '').split(/\r?\n/);
  const header = lines[0].split(';');
  const iUF = header.findIndex((h) => h.startsWith('Estado'));
  const iProd = header.indexOf('Produto');
  const iVal = header.indexOf('Valor de Venda');
  const iDate = header.indexOf('Data da Coleta');
  if (iUF < 0 || iProd < 0 || iVal < 0) throw new Error('Cabeçalho inesperado no CSV da ANP');
  for (let i = 1; i < lines.length; i++) {
    const c = lines[i].split(';');
    const key = PRODUCTS[c[iProd]];
    if (!key) continue;
    const v = parseFloat((c[iVal] || '').replace(',', '.'));
    if (!(v > 0)) continue;
    for (const uf of [c[iUF], 'BR']) {
      acc.sum[uf] ??= {};
      acc.sum[uf][key] ??= [0, 0];
      acc.sum[uf][key][0] += v;
      acc.sum[uf][key][1] += 1;
    }
    const d = c[iDate];
    if (d) {
      const iso = d.split('/').reverse().join('-');
      if (!acc.maxDate || iso > acc.maxDate) acc.maxDate = iso;
    }
  }
}

async function main() {
  if (existsSync(OUT) && !process.env.FORCE_FUEL_FETCH) {
    const cur = JSON.parse(readFileSync(OUT, 'utf8'));
    const ageDays = (Date.now() - new Date(cur.fetchedAt).getTime()) / 864e5;
    if (ageDays < MAX_AGE_DAYS) {
      console.log(`[fuel] JSON tem ${ageDays.toFixed(1)} dias — mantendo (FORCE_FUEL_FETCH=1 para forçar)`);
      return;
    }
  }

  const html = await (await get(INDEX_URL)).text();
  const links = [...html.matchAll(/href="([^"]+\.csv)"/g)].map((m) => m[1]);
  const geList = byMonth(links, 'gasolina-etanol');
  const dgList = byMonth(links, 'diesel-gnv');
  const ge = geList[0];
  if (!ge) throw new Error('CSV de gasolina/etanol não encontrado na página da ANP');
  const dgFor = (key) => dgList.find((d) => d.key === key);

  const cur = await monthData(ge, dgFor(ge.key));
  const states = cur.states;
  if (!states.BR?.gasolina) throw new Error('Sem dados de gasolina — abortando');

  // Mês anterior, para mostrar a variação mensal
  let previous = null;
  const prevGe = geList[1];
  if (prevGe) {
    try {
      const prev = await monthData(prevGe, dgFor(prevGe.key));
      previous = { period: prevGe.key, states: prev.states };
    } catch (err) {
      console.warn(`[fuel] mês anterior indisponível: ${err.message}`);
    }
  }

  const data = {
    source: 'ANP — Levantamento de Preços de Combustíveis',
    period: ge.key, // AAAA-MM
    lastCollection: cur.lastCollection,
    fetchedAt: new Date().toISOString(),
    states,
    previous,
  };
  writeFileSync(OUT, JSON.stringify(data, null, 2) + '\n');
  console.log(`[fuel] ${ge.key}: BR gasolina R$ ${states.BR.gasolina} · etanol R$ ${states.BR.etanol} · GNV R$ ${states.BR.gnv}`);
}

main().catch((err) => {
  if (existsSync(OUT)) {
    console.warn(`[fuel] falha ao atualizar (${err.message}) — usando JSON existente`);
  } else {
    console.error(`[fuel] falha e sem JSON de fallback: ${err.message}`);
    process.exit(1);
  }
});

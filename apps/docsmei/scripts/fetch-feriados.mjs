#!/usr/bin/env node
// Busca os feriados nacionais do ano corrente e do próximo na BrasilAPI e grava
// app/data/feriados.json. Usado para calcular o vencimento do DAS-MEI (dia 20, prorrogado
// para o próximo dia útil quando cai em fim de semana ou feriado).
//
// Fonte: https://brasilapi.com.br/api/feriados/v1/{ano} (API pública, sem chave).
// Roda automaticamente no `prebuild`. Anos que falharem mantêm os dados já existentes.

import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, '..', 'app', 'data', 'feriados.json');

async function fetchYear(ano) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);
  try {
    const res = await fetch(`https://brasilapi.com.br/api/feriados/v1/${ano}`, {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (!Array.isArray(data) || data.length < 8) throw new Error('resposta inesperada');
    return data
      .filter((f) => /^\d{4}-\d{2}-\d{2}$/.test(f.date))
      .map((f) => ({ date: f.date, name: String(f.name) }));
  } finally {
    clearTimeout(timer);
  }
}

async function main() {
  const cur = existsSync(OUT) ? JSON.parse(readFileSync(OUT, 'utf8')) : { anos: {} };
  const anos = { ...(cur.anos || {}) };
  const now = new Date().getFullYear();
  let changed = false;

  for (const ano of [now, now + 1]) {
    try {
      const lista = await fetchYear(ano);
      if (JSON.stringify(anos[ano]) !== JSON.stringify(lista)) {
        anos[ano] = lista;
        changed = true;
      }
      console.log(`[feriados] ${ano}: ${lista.length} feriados nacionais`);
    } catch (err) {
      console.warn(`[feriados] ${ano}: falha (${err.message}); mantendo dados existentes.`);
    }
  }

  // Mantém apenas o ano anterior, o corrente e os futuros
  for (const k of Object.keys(anos)) if (Number(k) < now - 1) { delete anos[k]; changed = true; }

  if (!changed) {
    console.log('[feriados] sem mudanças');
    return;
  }
  writeFileSync(
    OUT,
    JSON.stringify(
      { fonte: 'BrasilAPI - https://brasilapi.com.br/api/feriados/v1/{ano}', fetchedAt: new Date().toISOString(), anos },
      null,
      2,
    ) + '\n',
  );
  console.log('[feriados] JSON atualizado');
}

main().catch((err) => {
  console.warn(`[feriados] erro inesperado (${err.message}); mantendo o JSON existente.`);
  process.exit(0);
});

#!/usr/bin/env node
// Busca a lista de bancos (código COMPE + nome) na BrasilAPI e grava app/data/banks.json.
// Usado no Gerador de Conta Bancária.
//
// Fonte: https://brasilapi.com.br/api/banks/v1 (espelho do cadastro de participantes do
// STR/BCB; API pública, sem chave).
//
// Roda no `prebuild`. Em caso de falha, mantém o JSON existente e sai com código 0.

import { writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, '..', 'app', 'data', 'banks.json');
const URL = 'https://brasilapi.com.br/api/banks/v1';

async function main() {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 20000);
  try {
    const res = await fetch(URL, {
      signal: ctrl.signal,
      headers: { Accept: 'application/json', 'User-Agent': 'GeradorFacilBuild/1.0' },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (!Array.isArray(data)) throw new Error('resposta não é uma lista');

    const seen = new Set();
    const banks = data
      .filter((b) => Number.isInteger(b.code) && b.code > 0 && b.code < 1000 && (b.fullName || b.name))
      .map((b) => ({
        codigo: String(b.code).padStart(3, '0'),
        nome: String(b.fullName || b.name).replace(/\s+/g, ' ').trim(),
      }))
      .filter((b) => (seen.has(b.codigo) ? false : (seen.add(b.codigo), true)))
      .sort((a, b) => a.codigo.localeCompare(b.codigo));

    // Sanidade: a lista oficial tem centenas de instituições com código COMPE.
    if (banks.length < 100) throw new Error(`lista muito curta (${banks.length} bancos)`);

    const json = {
      fonte: 'BrasilAPI — /api/banks/v1',
      atualizadoEm: new Date().toISOString().slice(0, 10),
      bancos: banks,
    };
    writeFileSync(OUT, JSON.stringify(json, null, 1) + '\n');
    console.log(`[fetch-banks] OK: ${banks.length} bancos`);
  } catch (err) {
    const keep = existsSync(OUT) ? ` Mantendo ${OUT}.` : '';
    console.warn(`[fetch-banks] Falha ao buscar bancos: ${err.message}.${keep}`);
  } finally {
    clearTimeout(timer);
  }
}

main();

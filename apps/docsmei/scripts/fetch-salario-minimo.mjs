#!/usr/bin/env node
// Busca o salário mínimo nacional vigente na série 1619 do SGS (Banco Central do Brasil)
// e grava app/data/salario-minimo.json. O DAS-MEI usa 5% desse valor como contribuição ao INSS.
//
// Fonte: https://api.bcb.gov.br/dados/serie/bcdata.sgs.1619/dados/ultimos/20?formato=json
// (API pública, sem chave; o endpoint "ultimos" aceita no máximo 20 registros). Roda automaticamente no `prebuild`.
// Se a API falhar ou devolver algo inesperado, o JSON existente é mantido e o build continua.

import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, '..', 'app', 'data', 'salario-minimo.json');
const URL = 'https://api.bcb.gov.br/dados/serie/bcdata.sgs.1619/dados/ultimos/20?formato=json';

async function main() {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);
  let rows;
  try {
    const res = await fetch(URL, { signal: controller.signal, headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    rows = await res.json();
  } finally {
    clearTimeout(timer);
  }

  if (!Array.isArray(rows) || rows.length === 0) throw new Error('resposta vazia');

  // Cada linha: { data: "01/12/2026", valor: "1621.00" }
  const parsed = rows
    .map((r) => {
      const [d, m, y] = String(r.data).split('/');
      return { iso: `${y}-${m}-${d}`, valor: Number(r.valor) };
    })
    .filter((r) => /^\d{4}-\d{2}-\d{2}$/.test(r.iso) && Number.isFinite(r.valor) && r.valor > 500 && r.valor < 20000)
    .sort((a, b) => (a.iso < b.iso ? -1 : 1));

  if (parsed.length === 0) throw new Error('nenhum valor válido na série');

  const atual = parsed[parsed.length - 1];
  // Início da vigência = primeiro mês da sequência mais recente com o mesmo valor
  let inicio = atual.iso;
  for (let i = parsed.length - 1; i >= 0 && parsed[i].valor === atual.valor; i--) inicio = parsed[i].iso;

  const out = {
    valor: atual.valor,
    ano: Number(atual.iso.slice(0, 4)),
    vigenciaDesde: inicio,
    referencia: atual.iso,
    fonte: 'Banco Central do Brasil - SGS, série 1619 (Salário mínimo)',
    fonteUrl: URL,
    fetchedAt: new Date().toISOString(),
  };

  if (existsSync(OUT)) {
    const cur = JSON.parse(readFileSync(OUT, 'utf8'));
    if (cur.valor === out.valor && cur.referencia === out.referencia) {
      console.log(`[salario-minimo] sem mudanças (R$ ${out.valor} desde ${out.vigenciaDesde})`);
      return;
    }
  }

  writeFileSync(OUT, JSON.stringify(out, null, 2) + '\n');
  console.log(`[salario-minimo] atualizado: R$ ${out.valor} (vigente desde ${out.vigenciaDesde})`);
}

main().catch((err) => {
  console.warn(`[salario-minimo] falha ao buscar (${err.message}); mantendo o JSON existente.`);
  process.exit(0);
});

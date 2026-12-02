/**
 * Inteiro aleatório uniforme em [0, max) usando a Web Crypto API (sem viés de módulo).
 * Usado onde a imprevisibilidade importa (senhas). Cai para Math.random se a API não existir.
 */
export function secureRandomInt(max: number): number {
  if (max <= 0) return 0;
  const c = typeof globalThis !== 'undefined' ? globalThis.crypto : undefined;
  if (!c || typeof c.getRandomValues !== 'function') return Math.floor(Math.random() * max);
  const limit = Math.floor(0x100000000 / max) * max;
  const buf = new Uint32Array(1);
  let x: number;
  do {
    c.getRandomValues(buf);
    x = buf[0];
  } while (x >= limit);
  return x % max;
}

/**
 * Sorteia `qty` inteiros distintos em [min, max] sem alocar o intervalo inteiro
 * (evita travar o navegador com intervalos enormes, ex.: 1 a 1.000.000.000).
 */
export function sampleUnique(min: number, max: number, qty: number): number[] {
  const lo = Math.ceil(Math.min(min, max));
  const hi = Math.floor(Math.max(min, max));
  const range = hi - lo + 1;
  if (!Number.isFinite(range) || range <= 0) return [];
  const n = Math.max(0, Math.min(Math.floor(qty), range));
  // Intervalo pequeno ou amostra grande em relação ao intervalo: Fisher-Yates parcial.
  if (range <= 100000 || n > range / 2) {
    if (range > 5_000_000) {
      // n > range/2 com intervalo gigante é inviável; limita ao razoável.
      return sampleUnique(lo, hi, Math.min(n, 100000));
    }
    const pool = Array.from({ length: range }, (_, i) => lo + i);
    for (let i = 0; i < n; i++) {
      const j = i + Math.floor(Math.random() * (range - i));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    return pool.slice(0, n);
  }
  const picked = new Set<number>();
  while (picked.size < n) picked.add(lo + Math.floor(Math.random() * range));
  return Array.from(picked);
}

// CNPJ numérico e alfanumérico (IN RFB nº 2.229/2024; novas inscrições alfanuméricas a
// partir de julho de 2026). As 12 primeiras posições aceitam 0–9 e A–Z; os 2 dígitos
// verificadores continuam numéricos. Cada caractere vale (código ASCII − 48): '0'–'9' →
// 0–9, 'A' → 17, …, 'Z' → 42. Pesos e regra do módulo 11 são os mesmos do CNPJ numérico.
// Exemplo oficial (Serpro): 12.ABC.345/01DE-35.

const W1 = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
const W2 = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
const ALNUM = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';

const val = (c: string) => c.charCodeAt(0) - 48;

function dv(chars: string, weights: number[]): number {
  let sum = 0;
  for (let i = 0; i < weights.length; i++) sum += val(chars[i]) * weights[i];
  const r = sum % 11;
  return r < 2 ? 0 : 11 - r;
}

/** Calcula os 2 dígitos verificadores para uma base de 12 caracteres (0–9, A–Z). */
export function cnpjCheckDigits(base12: string): [number, number] {
  const b = base12.toUpperCase();
  const d1 = dv(b, W1);
  const d2 = dv(b + d1, W2);
  return [d1, d2];
}

/** Remove máscara e normaliza: mantém 0–9 e A–Z (maiúsculas), até 14 caracteres. */
export function cleanCNPJ(value: string): string {
  return value.toUpperCase().replace(/[^0-9A-Z]/g, '').slice(0, 14);
}

export function formatCNPJ(value: string): string {
  const c = cleanCNPJ(value);
  if (c.length <= 2) return c;
  if (c.length <= 5) return `${c.slice(0, 2)}.${c.slice(2)}`;
  if (c.length <= 8) return `${c.slice(0, 2)}.${c.slice(2, 5)}.${c.slice(5)}`;
  if (c.length <= 12) return `${c.slice(0, 2)}.${c.slice(2, 5)}.${c.slice(5, 8)}/${c.slice(8)}`;
  return `${c.slice(0, 2)}.${c.slice(2, 5)}.${c.slice(5, 8)}/${c.slice(8, 12)}-${c.slice(12)}`;
}

export function isAlphanumericCNPJ(value: string): boolean {
  return /[A-Z]/.test(cleanCNPJ(value).slice(0, 12));
}

/** Gera um CNPJ válido (matriz 0001). `alfanumerico` usa letras e números na raiz e na ordem. */
export function generateCNPJ(formatted: boolean, alfanumerico = false): string {
  let base = '';
  const pick = () =>
    alfanumerico ? ALNUM[Math.floor(Math.random() * ALNUM.length)] : String(Math.floor(Math.random() * 10));
  for (let i = 0; i < 8; i++) base += pick();
  if (alfanumerico) {
    // Garante ao menos uma letra na raiz para que o número seja de fato alfanumérico.
    if (!/[A-Z]/.test(base)) {
      const pos = Math.floor(Math.random() * 8);
      base = base.slice(0, pos) + ALNUM[10 + Math.floor(Math.random() * 26)] + base.slice(pos + 1);
    }
  } else if (/^(\d)\1{7}$/.test(base)) {
    return generateCNPJ(formatted, alfanumerico);
  }
  base += '0001';
  const [d1, d2] = cnpjCheckDigits(base);
  const full = `${base}${d1}${d2}`;
  return formatted ? formatCNPJ(full) : full;
}

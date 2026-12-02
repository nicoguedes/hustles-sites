// Matrícula única de certidões do Registro Civil (32 dígitos), conforme o Provimento CNJ
// nº 3/2009, hoje consolidado no Código Nacional de Normas (Provimento CNJ nº 149/2023,
// alterado pelo nº 182/2024):
//
//   CCCCCC . AA . 55 . YYYY . L . NNNNN . FFF . TTTTTTT - DD
//   1–6   Código Nacional da Serventia (CNS)
//   7–8   Código do acervo (01 = acervo próprio; 02 = acervo incorporado)
//   9–10  Código do serviço: 55 = Registro Civil das Pessoas Naturais
//   11–14 Ano do registro
//   15    Tipo do livro: 1 = A (nascimento), 2 = B (casamento), 3 = B Auxiliar,
//         4 = C (óbito), 5 = C Auxiliar (natimorto), 6 = D (proclamas), 7 = E
//   16–20 Número do livro
//   21–23 Número da folha
//   24–30 Número do termo
//   31–32 Dígitos verificadores (módulo 11)
//
// Dígitos verificadores: soma ponderada com pesos que começam em 2 (1º DV, sobre 30
// dígitos) ou 1 (2º DV, sobre 31 dígitos), crescem de 1 em 1 e voltam a 0 depois do 10;
// DV = soma mod 11, e resto 10 vira 1. Mesmo algoritmo da biblioteca validate-docbr.

export type CertidaoType = 'nascimento' | 'casamento' | 'obito';

export const TIPO_LIVRO: Record<CertidaoType, number> = {
  nascimento: 1, // Livro A
  casamento: 2, // Livro B
  obito: 4, // Livro C
};

function weightedSum(digits: number[]): number {
  let total = 0;
  let weight = 32 - digits.length;
  for (const d of digits) {
    total += d * weight;
    weight = weight >= 10 ? 0 : weight + 1;
  }
  return total;
}

export function certidaoCheckDigits(base30: number[]): [number, number] {
  let dv1 = weightedSum(base30) % 11;
  if (dv1 > 9) dv1 = 1;
  let dv2 = weightedSum([...base30, dv1]) % 11;
  if (dv2 > 9) dv2 = 1;
  return [dv1, dv2];
}

export function formatCertidao(m: string): string {
  return `${m.slice(0, 6)}.${m.slice(6, 8)}.${m.slice(8, 10)}.${m.slice(10, 14)}.${m.slice(14, 15)}.${m.slice(15, 20)}.${m.slice(20, 23)}.${m.slice(23, 30)}-${m.slice(30, 32)}`;
}

const rnd = (n: number) => Array.from({ length: n }, () => Math.floor(Math.random() * 10));

export function generateCertidao(tipo: CertidaoType, formatted: boolean): string {
  const anoAtual = new Date().getFullYear();
  const ano = 1950 + Math.floor(Math.random() * (anoAtual - 1950 + 1));

  const digits: number[] = [
    ...rnd(6), // CNS da serventia
    0, 1, // acervo próprio
    5, 5, // Registro Civil das Pessoas Naturais
    ...String(ano).split('').map(Number),
    TIPO_LIVRO[tipo],
    ...rnd(5), // livro
    ...rnd(3), // folha
    ...rnd(7), // termo
  ];
  digits.push(...certidaoCheckDigits(digits));

  const matricula = digits.join('');
  return formatted ? formatCertidao(matricula) : matricula;
}

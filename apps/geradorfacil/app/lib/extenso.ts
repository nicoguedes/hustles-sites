// Conversão de números para extenso em português do Brasil.
// Regras: "e" entre centenas, dezenas e unidades ("cento e vinte e um"); entre grupos de
// milhar, "e" só antes do último grupo quando ele é menor que 100 ou centena exata
// ("mil e cem", "dois mil e cinco", mas "mil duzentos e trinta"). "Um milhão de reais"
// quando o valor é milhão/bilhão/trilhão redondo.

const UNIDADES = ['', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove'];
const DEZ_A_DEZENOVE = ['dez', 'onze', 'doze', 'treze', 'quatorze', 'quinze', 'dezesseis', 'dezessete', 'dezoito', 'dezenove'];
const DEZENAS = ['', '', 'vinte', 'trinta', 'quarenta', 'cinquenta', 'sessenta', 'setenta', 'oitenta', 'noventa'];
const CENTENAS = ['', 'cento', 'duzentos', 'trezentos', 'quatrocentos', 'quinhentos', 'seiscentos', 'setecentos', 'oitocentos', 'novecentos'];
const ESCALAS: [string, string][] = [
  ['', ''],
  ['mil', 'mil'],
  ['milhão', 'milhões'],
  ['bilhão', 'bilhões'],
  ['trilhão', 'trilhões'],
];

/** Maior inteiro suportado: 999 trilhões (cabe com folga em Number.MAX_SAFE_INTEGER). */
export const MAX_EXTENSO = 999_999_999_999_999;

function ate999(n: number): string {
  if (n === 0) return '';
  if (n === 100) return 'cem';
  const c = Math.floor(n / 100);
  const d = Math.floor((n % 100) / 10);
  const u = n % 10;
  const partes: string[] = [];
  if (c > 0) partes.push(CENTENAS[c]);
  if (d === 1) {
    partes.push(DEZ_A_DEZENOVE[u]);
  } else {
    if (d > 1) partes.push(DEZENAS[d]);
    if (u > 0) partes.push(UNIDADES[u]);
  }
  return partes.join(' e ');
}

/** Inteiro não negativo por extenso. Retorna '' se fora do intervalo suportado. */
export function inteiroPorExtenso(valor: number): string {
  if (!Number.isFinite(valor) || valor < 0) return '';
  const n = Math.floor(valor);
  if (n === 0) return 'zero';
  if (n > MAX_EXTENSO) return '';

  const grupos: number[] = []; // do menos para o mais significativo
  let resto = n;
  while (resto > 0) {
    grupos.push(resto % 1000);
    resto = Math.floor(resto / 1000);
  }

  const partes: { texto: string; valor: number }[] = [];
  for (let i = grupos.length - 1; i >= 0; i--) {
    const g = grupos[i];
    if (g === 0) continue;
    let texto: string;
    if (i === 0) texto = ate999(g);
    else if (i === 1) texto = g === 1 ? 'mil' : `${ate999(g)} mil`;
    else texto = `${ate999(g)} ${g === 1 ? ESCALAS[i][0] : ESCALAS[i][1]}`;
    partes.push({ texto, valor: g });
  }

  if (partes.length === 1) return partes[0].texto;
  const ultimo = partes[partes.length - 1];
  const inicio = partes.slice(0, -1).map((p) => p.texto).join(' ');
  const usaE = ultimo.valor < 100 || ultimo.valor % 100 === 0;
  return usaE ? `${inicio} e ${ultimo.texto}` : `${inicio} ${ultimo.texto}`;
}

/**
 * Valor monetário em reais por extenso (ex.: 1250.5 → "mil duzentos e cinquenta reais e
 * cinquenta centavos"). Retorna '' para valores negativos, não finitos ou acima do limite.
 */
export function reaisPorExtenso(valor: number): string {
  if (!Number.isFinite(valor) || valor < 0) return '';
  const totalCentavos = Math.round(valor * 100);
  const inteiro = Math.floor(totalCentavos / 100);
  const centavos = totalCentavos % 100;
  if (inteiro > MAX_EXTENSO) return '';

  let texto = '';
  if (inteiro > 0) {
    texto = inteiroPorExtenso(inteiro);
    // "um milhão de reais", "dois bilhões de reais"
    const redondoEmMilhoes = inteiro >= 1_000_000 && inteiro % 1_000_000 === 0;
    texto += redondoEmMilhoes ? ' de reais' : inteiro === 1 ? ' real' : ' reais';
  }
  if (centavos > 0) {
    if (texto) texto += ' e ';
    texto += inteiroPorExtenso(centavos) + (centavos === 1 ? ' centavo' : ' centavos');
  }
  return texto || 'zero real';
}

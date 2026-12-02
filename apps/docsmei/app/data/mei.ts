import salarioMinimo from './salario-minimo.json';
import feriados from './feriados.json';

/**
 * Dados do MEI usados pela calculadora DAS-MEI e pelos textos do site.
 *
 * - Salário mínimo: atualizado automaticamente no `prebuild` (scripts/fetch-salario-minimo.mjs)
 *   a partir da série 1619 do SGS/Banco Central. 2026: R$ 1.621,00 (Decreto nº 12.797/2025).
 * - Contribuição ao INSS do MEI: 5% do salário mínimo (LC 123/2006, art. 18-A, § 3º, IV, e
 *   Lei 8.212/91, art. 21, § 2º, II, "a").
 * - ICMS R$ 1,00 e ISS R$ 5,00 fixos por mês (LC 123/2006, art. 18-A, § 3º, V).
 * - Vencimento: dia 20 do mês seguinte; prorrogado para o próximo dia útil se não houver
 *   expediente bancário (manual do PGMEI / Receita Federal). Feriados nacionais vêm da BrasilAPI
 *   (scripts/fetch-feriados.mjs).
 */

export const SALARIO_MINIMO: number = salarioMinimo.valor;
/** Ano a que o salário mínimo vigente se refere (ano de referência dos valores do DAS). */
export const ANO_REFERENCIA: number = salarioMinimo.ano;
export const SALARIO_MINIMO_VIGENCIA: string = salarioMinimo.vigenciaDesde;

export const PERCENTUAL_INSS = 0.05;
export const ICMS_MEI = 1;
export const ISS_MEI = 5;

/** Valor do INSS do MEI arredondado em centavos. */
export const INSS_MEI = Math.round(SALARIO_MINIMO * PERCENTUAL_INSS * 100) / 100;

export type Atividade = 'comercio' | 'servicos' | 'ambos';

export const VALORES_DAS: Record<Atividade, { inss: number; icms: number; iss: number; total: number; label: string }> = {
  comercio: { inss: INSS_MEI, icms: ICMS_MEI, iss: 0, total: round2(INSS_MEI + ICMS_MEI), label: 'Comércio ou Indústria' },
  servicos: { inss: INSS_MEI, icms: 0, iss: ISS_MEI, total: round2(INSS_MEI + ISS_MEI), label: 'Serviços' },
  ambos: { inss: INSS_MEI, icms: ICMS_MEI, iss: ISS_MEI, total: round2(INSS_MEI + ICMS_MEI + ISS_MEI), label: 'Comércio e Serviços' },
};

/**
 * Limite anual de receita bruta do MEI por ano-calendário.
 * - Até 2026: R$ 81.000 (LC 123/2006, art. 18-A, § 1º, redação da LC 155/2016).
 * - 2027: R$ 110.000 (limite transitório, art. 2º da LC 238, de 21/10/2026).
 * - 2028 em diante: R$ 140.000 (LC 238/2026, efeitos a partir de 1º/1/2028).
 */
export const LIMITES_MEI: Record<number, number> = {
  2026: 81000,
  2027: 110000,
  2028: 140000,
};

export function limiteAnual(ano: number): number {
  if (ano <= 2026) return 81000;
  if (ano === 2027) return 110000;
  return 140000;
}

export function limiteMensalProporcional(ano: number): number {
  return limiteAnual(ano) / 12;
}

export const LIMITE_ANUAL_ATUAL = limiteAnual(ANO_REFERENCIA);

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

const FERIADOS: Set<string> = new Set(
  Object.values((feriados as { anos: Record<string, { date: string }[]> }).anos)
    .flat()
    .map((f) => f.date),
);

function iso(d: Date): string {
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}

/** Vencimento do DAS de uma competência (mês 1-12): dia 20 do mês seguinte, ajustado para dia útil. */
export function vencimentoDas(anoCompetencia: number, mesCompetencia: number): Date {
  const d = new Date(anoCompetencia, mesCompetencia, 20); // mês seguinte (Date usa mês 0-based)
  while (d.getDay() === 0 || d.getDay() === 6 || FERIADOS.has(iso(d))) {
    d.setDate(d.getDate() + 1);
  }
  return d;
}

/** Anos para os quais há feriados carregados (o cálculo é exato apenas nesses anos). */
export const ANOS_COM_FERIADOS: number[] = Object.keys((feriados as { anos: Record<string, unknown> }).anos).map(Number);

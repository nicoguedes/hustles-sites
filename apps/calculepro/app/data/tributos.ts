// =====================================================================
// Tabelas legais centralizadas do CalculePro (valores fixados em lei).
// Atualize TODOS os valores deste arquivo uma vez por ano (janeiro),
// ou quando houver nova lei/portaria. Nada aqui vem de API: são tabelas
// publicadas em lei, portaria ou instrução normativa.
// Última revisão: 02/12/2026 (vigência: competências de 2026).
// =====================================================================

export const TAX_YEAR = 2026;

// ---------------------------------------------------------------------
// Salário mínimo nacional 2026: R$ 1.621,00 (Decreto nº 12.797, de 23/12/2025)
// Fonte: https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/decreto/d12797.htm
// ---------------------------------------------------------------------
export const SALARIO_MINIMO = 1621.0;

// ---------------------------------------------------------------------
// INSS — Empregado, empregado doméstico e trabalhador avulso (2026)
// Portaria Interministerial MPS/MF nº 13, de 09/01/2026 (Anexo II)
// Fonte: https://www.gov.br/inss/pt-br/direitos-e-deveres/inscricao-e-contribuicao/tabela-de-contribuicao-mensal
// Cálculo progressivo: cada alíquota incide só sobre a parcela dentro da faixa
// (EC 103/2019, art. 28).
// ---------------------------------------------------------------------
export const INSS_BRACKETS = [
  { max: 1621.0, rate: 0.075 },
  { max: 2902.84, rate: 0.09 },
  { max: 4354.27, rate: 0.12 },
  { max: 8475.55, rate: 0.14 },
] as const;

/** Teto do salário de contribuição (e dos benefícios) do INSS em 2026. */
export const INSS_TETO = 8475.55;

// ---------------------------------------------------------------------
// IRRF — Tabela progressiva mensal (vigente desde maio/2025, mantida em 2026)
// Lei nº 15.191/2025. Fonte (Receita Federal):
// https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/tabelas/2026
// ---------------------------------------------------------------------
export const IR_BRACKETS = [
  { max: 2428.8, rate: 0, deduction: 0 },
  { max: 2826.65, rate: 0.075, deduction: 182.16 },
  { max: 3751.05, rate: 0.15, deduction: 394.16 },
  { max: 4664.68, rate: 0.225, deduction: 675.49 },
  { max: Infinity, rate: 0.275, deduction: 908.73 },
] as const;

/** Dedução mensal por dependente (Receita Federal, 2026). */
export const IR_DEDUCAO_DEPENDENTE = 189.59;

/** Desconto simplificado mensal (substitui as deduções legais quando for mais vantajoso). */
export const IR_DESCONTO_SIMPLIFICADO = 607.2;

// ---------------------------------------------------------------------
// Redução do IRRF — Lei nº 15.270/2025 (vigente desde 01/01/2026)
// Fonte: https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/tabelas/2026
// - Rendimentos tributáveis até R$ 5.000,00: redução de até R$ 312,89,
//   de modo que o imposto devido seja zero.
// - De R$ 5.000,01 a R$ 7.350,00: redução = 978,62 − 0,133145 × rendimentos.
// - Acima de R$ 7.350,00: sem redução.
// A faixa é definida pelos RENDIMENTOS TRIBUTÁVEIS BRUTOS (antes das deduções).
// Aplica-se também ao 13º salário e às férias (tributação em separado).
// ---------------------------------------------------------------------
export const IR_REDUCAO = {
  limiteIsencao: 5000.0,
  reducaoMaxima: 312.89,
  limiteReducao: 7350.0,
  constante: 978.62,
  fator: 0.133145,
} as const;

// ---------------------------------------------------------------------
// FGTS (Lei nº 8.036/1990)
// ---------------------------------------------------------------------
/** Depósito mensal do empregador (art. 15). */
export const FGTS_ALIQUOTA = 0.08;
/** Multa rescisória na dispensa sem justa causa (art. 18, §1º). */
export const FGTS_MULTA_SEM_JUSTA_CAUSA = 0.4;
/** Multa na rescisão por acordo (CLT, art. 484-A). */
export const FGTS_MULTA_ACORDO = 0.2;
/** Saque permitido na rescisão por acordo (CLT, art. 484-A, §1º). */
export const FGTS_SAQUE_ACORDO = 0.8;

// ---------------------------------------------------------------------
// Aviso prévio proporcional (Lei nº 12.506/2011; Nota Técnica MTE 184/2012)
// 30 dias + 3 dias por ano completo de serviço, até 90 dias.
// ---------------------------------------------------------------------
export const AVISO_PREVIO_BASE = 30;
export const AVISO_PREVIO_DIAS_POR_ANO = 3;
export const AVISO_PREVIO_MAX = 90;

// ---------------------------------------------------------------------
// MEI 2026 — Lei Complementar nº 123/2006, art. 18-A
// DAS = 5% do salário mínimo (INSS) + R$ 1 de ICMS e/ou R$ 5 de ISS.
// Teto de faturamento: R$ 81.000/ano (https://www.gov.br/memp/pt-br/teto-do-mei)
// ---------------------------------------------------------------------
export const MEI_LIMITE_ANUAL = 81000;
export const MEI_INSS = Math.round(SALARIO_MINIMO * 0.05 * 100) / 100; // R$ 81,05
export const MEI_DAS_SERVICOS = Math.round((MEI_INSS + 5) * 100) / 100; // R$ 86,05

// =====================================================================
// Funções de cálculo
// =====================================================================

const round2 = (v: number) => Math.round(v * 100) / 100;
const safe = (v: number) => (Number.isFinite(v) && v > 0 ? v : 0);

/** INSS progressivo por faixa, limitado ao teto. */
export function calcINSS(salarioContribuicao: number): number {
  const bruto = safe(salarioContribuicao);
  let total = 0;
  let anterior = 0;
  for (const f of INSS_BRACKETS) {
    if (bruto <= anterior) break;
    total += (Math.min(bruto, f.max) - anterior) * f.rate;
    anterior = f.max;
  }
  return round2(total);
}

/** Aplica apenas a tabela progressiva mensal do IR sobre uma base de cálculo. */
export function calcIRTabela(baseCalculo: number): number {
  const base = safe(baseCalculo);
  for (const f of IR_BRACKETS) {
    if (base <= f.max) return round2(Math.max(0, base * f.rate - f.deduction));
  }
  return 0;
}

/** Redução da Lei 15.270/2025 a partir dos rendimentos tributáveis brutos. */
export function calcReducaoIR(rendimentosTributaveis: number, impostoTabela: number): number {
  const r = safe(rendimentosTributaveis);
  let reducao = 0;
  if (r <= IR_REDUCAO.limiteIsencao) {
    reducao = IR_REDUCAO.reducaoMaxima;
  } else if (r <= IR_REDUCAO.limiteReducao) {
    reducao = Math.max(0, IR_REDUCAO.constante - IR_REDUCAO.fator * r);
  }
  return round2(Math.min(reducao, impostoTabela));
}

export interface IRRFResultado {
  /** Rendimentos tributáveis brutos considerados. */
  rendimentos: number;
  /** Soma das deduções legais (INSS + dependentes + pensão). */
  deducoesLegais: number;
  /** Dedução efetivamente usada (a maior entre legais e simplificado). */
  deducaoUsada: number;
  usouSimplificado: boolean;
  baseCalculo: number;
  impostoTabela: number;
  reducao: number;
  /** IRRF final a reter. */
  irrf: number;
}

/**
 * IRRF mensal completo (2026):
 * 1) deduções legais = INSS + dependentes + pensão alimentícia;
 * 2) usa a maior entre deduções legais e desconto simplificado (R$ 607,20);
 * 3) aplica a tabela progressiva;
 * 4) abate a redução da Lei 15.270/2025 (isenção efetiva até R$ 5.000).
 * Use separadamente para salário, 13º e férias (cada um tem apuração própria).
 */
export function calcIRRF(params: {
  rendimentos: number;
  inss: number;
  dependentes?: number;
  pensao?: number;
}): IRRFResultado {
  const rendimentos = safe(params.rendimentos);
  const dependentes = Math.max(0, Math.floor(safe(params.dependentes ?? 0)));
  const deducoesLegais = round2(
    safe(params.inss) + dependentes * IR_DEDUCAO_DEPENDENTE + safe(params.pensao ?? 0),
  );
  const usouSimplificado = IR_DESCONTO_SIMPLIFICADO > deducoesLegais;
  const deducaoUsada = usouSimplificado ? IR_DESCONTO_SIMPLIFICADO : deducoesLegais;
  const baseCalculo = round2(Math.max(0, rendimentos - deducaoUsada));
  const impostoTabela = calcIRTabela(baseCalculo);
  const reducao = calcReducaoIR(rendimentos, impostoTabela);
  const irrf = round2(Math.max(0, impostoTabela - reducao));
  return { rendimentos, deducoesLegais, deducaoUsada, usouSimplificado, baseCalculo, impostoTabela, reducao, irrf };
}

/** Formata número como moeda brasileira. */
export const fmtBRL = (v: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(Number.isFinite(v) ? v : 0);

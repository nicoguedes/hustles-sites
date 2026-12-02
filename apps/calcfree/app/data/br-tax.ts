// Brazilian payroll tax tables (INSS + IRRF) for 2026.
//
// These values are set by law/decree and have no public API, so they are maintained by hand.
// They used to come from @hustles/ui (packages/ui/src/hooks/useBrazilRates.ts), which still holds
// the 2025 tables; CalcFree uses this local copy until the shared package is updated.
//
// Sources (checked 2026-12-02):
// - Salário mínimo 2026: R$ 1.621,00 — Decreto nº 12.797/2025.
// - INSS 2026 (empregado, doméstico, avulso): Portaria Interministerial MPS/MF nº 13, de 9/1/2026.
//   https://documentacao.senior.com.br/exigenciaslegais/noticias/trabalhista-previdenciaria/2026/2026-01-12-trabalhista-portaria-interministerial-mps-mf-n-13-nova-tabela-de-contribuicao-do-inss-para-2026/
// - IRRF 2026: monthly progressive table (Lei nº 15.191/2025) + monthly reduction created by
//   Lei nº 15.270/2025 (isenção efetiva até R$ 5.000; redução decrescente até R$ 7.350),
//   desconto simplificado mensal R$ 607,20, dedução por dependente R$ 189,59.
//   https://documentacao.senior.com.br/exigenciaslegais/noticias/federal/2025/2025-12-16-rf-orienta-fontes-pagadoras-e-contribuintes-a-calcular-reducao-do-imposto-de-renda-a-partir-de-1-de-janeiro-de-2026
//   https://www.brasildefato.com.br/2026/01/06/veja-faixas-e-aliquotas-das-novas-tabelas-do-imposto-de-renda-2026/
//
// Update every January (INSS/salário mínimo) and whenever the IR table changes.

export const TAX_YEAR = 2026;

export const SALARIO_MINIMO = 1621.0;

export const INSS_BRACKETS = [
  { min: 0, max: 1621.0, rate: 0.075 },
  { min: 1621.01, max: 2902.84, rate: 0.09 },
  { min: 2902.85, max: 4354.27, rate: 0.12 },
  { min: 4354.28, max: 8475.55, rate: 0.14 },
] as const;

export const INSS_TETO = 8475.55;

export const IR_BRACKETS = [
  { max: 2428.8, rate: 0, deduction: 0, label: 'Isento' },
  { max: 2826.65, rate: 0.075, deduction: 182.16, label: '7,5%' },
  { max: 3751.05, rate: 0.15, deduction: 394.16, label: '15%' },
  { max: 4664.68, rate: 0.225, deduction: 675.49, label: '22,5%' },
  { max: Infinity, rate: 0.275, deduction: 908.73, label: '27,5%' },
] as const;

export const IR_DEDUCAO_DEPENDENTE = 189.59;
export const IR_DESCONTO_SIMPLIFICADO = 607.2;

// Lei 15.270/2025 monthly reduction (applies to taxable income — rendimentos tributáveis).
export const IR_REDUTOR = {
  isencaoAte: 5000,
  reducaoMaxima: 312.89,
  faixaFinal: 7350,
  a: 978.62,
  b: 0.133145,
} as const;

export function calcINSS(bruto: number): number {
  if (!Number.isFinite(bruto) || bruto <= 0) return 0;
  let total = 0;
  let anterior = 0;
  for (const f of INSS_BRACKETS) {
    if (bruto <= anterior) break;
    const base = Math.min(bruto, f.max) - anterior;
    total += base * f.rate;
    anterior = f.max;
  }
  return total;
}

export function calcIRTabela(baseCalculo: number): { imposto: number; faixa: string; aliquota: number } {
  if (!Number.isFinite(baseCalculo) || baseCalculo <= 0) return { imposto: 0, faixa: 'Isento', aliquota: 0 };
  for (const b of IR_BRACKETS) {
    if (baseCalculo <= b.max) {
      return { imposto: Math.max(baseCalculo * b.rate - b.deduction, 0), faixa: b.label, aliquota: b.rate * 100 };
    }
  }
  return { imposto: 0, faixa: 'Isento', aliquota: 0 };
}

export function calcRedutorIR(rendimentosTributaveis: number, impostoTabela: number): number {
  if (impostoTabela <= 0 || rendimentosTributaveis <= 0) return 0;
  let reducao = 0;
  if (rendimentosTributaveis <= IR_REDUTOR.isencaoAte) {
    reducao = IR_REDUTOR.reducaoMaxima;
  } else if (rendimentosTributaveis <= IR_REDUTOR.faixaFinal) {
    reducao = IR_REDUTOR.a - IR_REDUTOR.b * rendimentosTributaveis;
  }
  return Math.min(Math.max(reducao, 0), impostoTabela);
}

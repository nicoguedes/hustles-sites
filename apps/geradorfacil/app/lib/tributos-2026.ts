// Tabelas tributárias vigentes em 2026 (valores definidos em lei/portaria; não há API
// oficial gratuita para elas, então são atualizadas manualmente uma vez por ano).
//
// Substitui as constantes de 2025 exportadas por @hustles/ui (pacote compartilhado que
// não deve ser alterado por este app).
//
// Fontes:
// - Salário mínimo 2026: R$ 1.621,00 — Decreto nº 12.797/2025.
// - INSS 2026 (empregado, doméstico e avulso): Portaria Interministerial MPS/MF nº 13,
//   de 09/01/2026 (DOU 14/01/2026). Teto R$ 8.475,55.
// - IRRF 2026: tabela progressiva mensal da Lei nº 15.191/2025 + redução mensal da
//   Lei nº 15.270/2025 (isenção para rendimentos até R$ 5.000,00, redução parcial até
//   R$ 7.350,00). Dedução por dependente R$ 189,59; desconto simplificado R$ 607,20.
//   https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/tabelas/2026
// - Simples Nacional, Anexos III e V: LC 123/2006, com redação da LC 155/2016 (sem
//   alteração para 2026).

export const TRIBUTOS_ANO = 2026;

export const SALARIO_MINIMO = 1621.0;

export const INSS_FAIXAS = [
  { max: 1621.0, aliquota: 0.075 },
  { max: 2902.84, aliquota: 0.09 },
  { max: 4354.27, aliquota: 0.12 },
  { max: 8475.55, aliquota: 0.14 },
] as const;

export const INSS_TETO = 8475.55;

export const IRRF_FAIXAS = [
  { max: 2428.8, aliquota: 0, deducao: 0 },
  { max: 2826.65, aliquota: 0.075, deducao: 182.16 },
  { max: 3751.05, aliquota: 0.15, deducao: 394.16 },
  { max: 4664.68, aliquota: 0.225, deducao: 675.49 },
  { max: Infinity, aliquota: 0.275, deducao: 908.73 },
] as const;

export const IR_DEDUCAO_DEPENDENTE = 189.59;
export const IR_DESCONTO_SIMPLIFICADO = 607.2;

/** Redução mensal da Lei 15.270/2025. */
export const IR_REDUCAO = {
  isencaoAte: 5000.0,
  reducaoMaxima: 312.89,
  faixaParcialAte: 7350.0,
  constante: 978.62,
  fator: 0.133145,
} as const;

export const SIMPLES_ANEXO_III = [
  { teto: 180000, aliq: 0.06, deduc: 0 },
  { teto: 360000, aliq: 0.112, deduc: 9360 },
  { teto: 720000, aliq: 0.135, deduc: 17640 },
  { teto: 1800000, aliq: 0.16, deduc: 35640 },
  { teto: 3600000, aliq: 0.21, deduc: 125640 },
  { teto: 4800000, aliq: 0.33, deduc: 648000 },
] as const;

export const SIMPLES_ANEXO_V = [
  { teto: 180000, aliq: 0.155, deduc: 0 },
  { teto: 360000, aliq: 0.18, deduc: 4500 },
  { teto: 720000, aliq: 0.195, deduc: 9900 },
  { teto: 1800000, aliq: 0.205, deduc: 17100 },
  { teto: 3600000, aliq: 0.23, deduc: 62100 },
  { teto: 4800000, aliq: 0.305, deduc: 540000 },
] as const;

const safe = (v: number) => (Number.isFinite(v) && v > 0 ? v : 0);

/** INSS progressivo do empregado (limitado ao teto). */
export function calcINSS(bruto: number): number {
  const b = safe(bruto);
  let total = 0;
  let anterior = 0;
  for (const f of INSS_FAIXAS) {
    if (b <= anterior) break;
    total += (Math.min(b, f.max) - anterior) * f.aliquota;
    anterior = f.max;
  }
  return Math.round(total * 100) / 100;
}

/**
 * IRRF mensal sobre salário (2026): aplica a tabela progressiva sobre a base de cálculo
 * (bruto − maior entre deduções legais e desconto simplificado) e depois a redução da
 * Lei 15.270/2025, que considera os rendimentos tributáveis brutos do mês.
 */
export function calcIRRF(bruto: number, inss: number, dependentes = 0): number {
  const b = safe(bruto);
  const deps = Math.max(0, Math.floor(safe(dependentes)));
  const deducoesLegais = safe(inss) + deps * IR_DEDUCAO_DEPENDENTE;
  const base = b - Math.max(deducoesLegais, IR_DESCONTO_SIMPLIFICADO);
  if (base <= 0) return 0;

  let imposto = 0;
  for (const f of IRRF_FAIXAS) {
    if (base <= f.max) {
      imposto = Math.max(0, base * f.aliquota - f.deducao);
      break;
    }
  }

  let reducao = 0;
  if (b <= IR_REDUCAO.isencaoAte) {
    reducao = Math.min(imposto, IR_REDUCAO.reducaoMaxima);
  } else if (b <= IR_REDUCAO.faixaParcialAte) {
    reducao = Math.max(0, IR_REDUCAO.constante - IR_REDUCAO.fator * b);
  }
  return Math.round(Math.max(0, imposto - reducao) * 100) / 100;
}

/** Simples Nacional: alíquota efetiva pela receita bruta anualizada (RBT12 ≈ mensal × 12). */
export function calcSimplesNacional(
  faturamentoMensal: number,
  anexo: typeof SIMPLES_ANEXO_III | typeof SIMPLES_ANEXO_V
): { imposto: number; aliquotaEfetiva: number } {
  const mensal = safe(faturamentoMensal);
  const rbt12 = mensal * 12;
  if (rbt12 === 0) return { imposto: 0, aliquotaEfetiva: 0 };
  const faixa = anexo.find((f) => rbt12 <= f.teto) ?? anexo[anexo.length - 1];
  const aliquotaEfetiva = Math.max(0, (rbt12 * faixa.aliq - faixa.deduc) / rbt12);
  return { imposto: mensal * aliquotaEfetiva, aliquotaEfetiva };
}

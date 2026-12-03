// Valores do MEI para motorista de aplicativo — fonte única para calculadoras e textos.
// Salário mínimo 2026: R$ 1.621 (Decreto 12.797/2025). INSS do MEI = 5% do salário mínimo.
// Transporte municipal de passageiros é serviço (ISS R$ 5); intermunicipal paga ICMS (R$ 1).
// Limite anual: R$ 81.000 em 2026; R$ 110.000 em 2027 e R$ 140.000 a partir de 2028 (LC 238/2026).

export const SALARIO_MINIMO = 1621;
export const MEI_INSS = Math.round(SALARIO_MINIMO * 0.05 * 100) / 100; // 81,05
export const DAS_MEI_MOTORISTA = MEI_INSS + 5; // 86,05 (ISS)
export const MEI_LIMITE_ANUAL = 81000;
export const MEI_LIMITE_ANUAL_2027 = 110000;
/** Alíquota inicial do Simples Nacional (Anexo III) — simplificação para quem passa do limite do MEI. */
export const SIMPLES_ALIQUOTA_INICIAL = 0.06;

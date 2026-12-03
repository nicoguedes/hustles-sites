import type { Vehicle } from './vehicles';

// Estimativas de custo para uso intenso em app (pesquisa 2025–2026: FIPE, NaPista, InstaCarro,
// ecarts/seguroauto, Localiza/Movida/Kovi). Todos os valores são apenas padrões — sempre editáveis.

/** Padrões quando nenhum carro é escolhido. */
export const DEFAULTS = {
  seguro: 400, // seguro com uso em app (UberX): R$ 350–700/mês
  manutencao: 400, // ~R$ 0,08/km a 5.000 km/mês (óleo, pneus, freios, revisões)
  ipva: 2400,
  depreciacao: 900, // carro de ~R$ 70 mil rodando ~5.000 km/mês
  aluguelSemanal: 650, // aluguel para app: R$ 490–1.020/semana (Moover, Kovi, Zarp)
};

/** IPVA ≈ 3,5% do valor FIPE (alíquota média usada na base de veículos). */
const IPVA_ALIQUOTA = 0.035;

export function valorEstimado(v: Vehicle): number {
  return v.ipvaAnual / IPVA_ALIQUOTA;
}

export const isEletrico = (v: Vehicle) => /\(elétrico\)/i.test(v.name);

/**
 * Depreciação mensal = perda pelo tempo (10%/ano; 7%/ano em elétricos) + perda pela
 * quilometragem (~0,1% do valor a cada 1.000 km — carro de app chega a 120 mil km em ~2 anos
 * e vende abaixo da FIPE).
 */
export function depreciacaoMensal(v: Vehicle, kmMes: number): number {
  const valor = valorEstimado(v);
  const taxaAno = isEletrico(v) ? 0.07 : 0.1;
  const porTempo = (valor * taxaAno) / 12;
  const porKm = valor * 0.001 * (kmMes / 1000);
  return Math.round((porTempo + porKm) / 10) * 10;
}

/** Manutenção mensal: o maior entre o valor do modelo e ~R$ 0,06/km (R$ 0,03/km em elétricos). */
export function manutencaoMensal(v: Vehicle, kmMes: number): number {
  const porKm = (isEletrico(v) ? 0.03 : 0.06) * kmMes;
  return Math.round(Math.max(v.manutencaoMensal, porKm) / 10) * 10;
}

/** Aluguel semanal → custo mensal (52 semanas / 12 meses). */
export const aluguelMensal = (semanal: number) => (semanal * 52) / 12;

/** Energia para elétricos (R$/kWh): casa ~R$ 0,85; eletroposto mediana ~R$ 2,00 (2026). */
export const KWH_CASA = 0.85;
export const KWH_ELETROPOSTO = 2.0;

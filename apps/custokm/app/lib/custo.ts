import { getFuelPrice } from '../data/fuel';
import { DEFAULTS, aluguelMensal } from '../data/vehicleCosts';
import type { MotoristaConfig } from './motoristaConfig';

/**
 * Custo por km a partir da configuração salva nas calculadoras (ou dos padrões).
 * Mesma fórmula das calculadoras: combustível/km + custos fixos mensais ÷ km do mês.
 */
export function custoPorKm(c: MotoristaConfig): { total: number; combustivel: number; fixo: number } {
  const comb = c.combustivel ?? 'gasolina';
  const preco = c.precoCombustivel ?? getFuelPrice(c.uf ?? 'BR', comb);
  const consumo = c.consumoKm ?? (comb === 'etanol' ? 8 : comb === 'gnv' ? 14 : comb === 'eletrico' ? 7 : 12);
  const kmMes = (c.kmDia ?? 200) * (c.diasMes ?? 25);
  const fixosMes = c.carroAlugado
    ? aluguelMensal(c.aluguelSemanal ?? DEFAULTS.aluguelSemanal)
    : (c.seguro ?? DEFAULTS.seguro) +
      (c.manutencao ?? DEFAULTS.manutencao) +
      (c.parcela ?? 0) +
      (c.ipva ?? DEFAULTS.ipva) / 12 +
      (c.depreciacao ?? DEFAULTS.depreciacao);
  const combustivel = consumo > 0 ? preco / consumo : 0;
  const fixo = kmMes > 0 ? fixosMes / kmMes : 0;
  return { total: combustivel + fixo, combustivel, fixo };
}

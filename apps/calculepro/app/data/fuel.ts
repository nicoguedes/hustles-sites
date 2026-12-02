// Preços médios de combustível (ANP), gerados no build por scripts/fetch-fuel-prices.mjs.
import fuelData from './fuel-prices.json';

export type Combustivel = 'gasolina' | 'etanol' | 'gnv';

const br = (fuelData.states as Record<string, Partial<Record<Combustivel, number>>>).BR;

/** Preço médio nacional (R$/litro ou R$/m³) usado como valor padrão nas calculadoras. */
export const FUEL_DEFAULTS: Record<Combustivel, number> = {
  gasolina: br.gasolina ?? 6.5,
  etanol: br.etanol ?? 4.4,
  gnv: br.gnv ?? 4.9,
};

const [year, month] = fuelData.period.split('-').map(Number);

/** Ex.: "outubro de 2026" */
export const FUEL_PERIOD_LABEL = new Date(year, month - 1, 1).toLocaleDateString('pt-BR', {
  month: 'long',
  year: 'numeric',
});

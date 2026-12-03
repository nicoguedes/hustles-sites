import fuelData from './fuel-prices.json';

export type Combustivel = 'gasolina' | 'etanol' | 'gnv' | 'eletrico';

/** Preço padrão da recarga em casa (R$/kWh, 2026). Eletroposto: ~R$ 2,00. */
export const KWH_PADRAO = 0.85;

type Prices = Partial<Record<Combustivel, number>>;

const states = fuelData.states as Record<string, Prices>;

export const UF_NAMES: Record<string, string> = {
  BR: 'Média Brasil',
  AC: 'Acre', AL: 'Alagoas', AM: 'Amazonas', AP: 'Amapá', BA: 'Bahia', CE: 'Ceará',
  DF: 'Distrito Federal', ES: 'Espírito Santo', GO: 'Goiás', MA: 'Maranhão', MG: 'Minas Gerais',
  MS: 'Mato Grosso do Sul', MT: 'Mato Grosso', PA: 'Pará', PB: 'Paraíba', PE: 'Pernambuco',
  PI: 'Piauí', PR: 'Paraná', RJ: 'Rio de Janeiro', RN: 'Rio Grande do Norte', RO: 'Rondônia',
  RR: 'Roraima', RS: 'Rio Grande do Sul', SC: 'Santa Catarina', SE: 'Sergipe', SP: 'São Paulo',
  TO: 'Tocantins',
};

/** 'BR' primeiro, depois estados em ordem alfabética do nome. */
export const UF_OPTIONS = Object.keys(states)
  .filter((uf) => UF_NAMES[uf])
  .sort((a, b) => (a === 'BR' ? -1 : b === 'BR' ? 1 : UF_NAMES[a].localeCompare(UF_NAMES[b], 'pt-BR')));

/** Preço médio ANP; se o estado não tem amostra do combustível (ex.: GNV), usa a média Brasil. */
export function getFuelPrice(uf: string, combustivel: Combustivel): number {
  if (combustivel === 'eletrico') return KWH_PADRAO;
  return states[uf]?.[combustivel] ?? states.BR[combustivel] ?? 0;
}

export function hasStatePrice(uf: string, combustivel: Combustivel): boolean {
  if (combustivel === 'eletrico') return false;
  return states[uf]?.[combustivel] != null;
}

const [year, month] = fuelData.period.split('-').map(Number);

/** Ex.: "outubro/2026" */
export const FUEL_PERIOD_LABEL = new Date(year, month - 1, 1).toLocaleDateString('pt-BR', {
  month: 'long',
  year: 'numeric',
});

export const FUEL_SOURCE = fuelData.source;

// ── Dados para as páginas /preco-combustivel ─────────────────────────────────

const previousStates = (fuelData.previous?.states ?? {}) as Record<string, Prices>;

export const FUEL_LAST_COLLECTION = fuelData.lastCollection as string;
export const FUEL_PERIOD = fuelData.period as string;

export const FUEL_PREVIOUS_PERIOD_LABEL = fuelData.previous
  ? (() => {
      const [y, m] = fuelData.previous.period.split('-').map(Number);
      return new Date(y, m - 1, 1).toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });
    })()
  : null;

export function getPreviousFuelPrice(uf: string, combustivel: Combustivel): number | null {
  return previousStates[uf]?.[combustivel] ?? null;
}

export function getStatePrices(uf: string): Prices {
  return states[uf] ?? {};
}

/** Slug do estado sem acentos: "São Paulo" → "sao-paulo". */
export function ufSlug(uf: string): string {
  return UF_NAMES[uf]
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, '-');
}

export const STATE_UFS = UF_OPTIONS.filter((uf) => uf !== 'BR');

export function ufFromSlug(slug: string): string | undefined {
  return STATE_UFS.find((uf) => ufSlug(uf) === slug);
}

/** Posição do estado no ranking (1 = mais barato) para o combustível. */
export function fuelRank(uf: string, combustivel: Combustivel): { pos: number; total: number } | null {
  const list = STATE_UFS.filter((u) => states[u]?.[combustivel] != null).sort(
    (a, b) => states[a][combustivel]! - states[b][combustivel]!,
  );
  const pos = list.indexOf(uf);
  return pos < 0 ? null : { pos: pos + 1, total: list.length };
}

export const UF_REGION: Record<string, string> = {
  AC: 'Norte', AM: 'Norte', AP: 'Norte', PA: 'Norte', RO: 'Norte', RR: 'Norte', TO: 'Norte',
  AL: 'Nordeste', BA: 'Nordeste', CE: 'Nordeste', MA: 'Nordeste', PB: 'Nordeste', PE: 'Nordeste',
  PI: 'Nordeste', RN: 'Nordeste', SE: 'Nordeste',
  DF: 'Centro-Oeste', GO: 'Centro-Oeste', MS: 'Centro-Oeste', MT: 'Centro-Oeste',
  ES: 'Sudeste', MG: 'Sudeste', RJ: 'Sudeste', SP: 'Sudeste',
  PR: 'Sul', RS: 'Sul', SC: 'Sul',
};

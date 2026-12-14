import {
  FUEL_LAST_COLLECTION,
  FUEL_PERIOD,
  FUEL_PERIOD_LABEL,
  UF_NAMES,
  getFuelPrice,
  getPreviousFuelPrice,
  type Combustivel,
} from '../data/fuel';

export const brl = (v: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v);

export const pct = (v: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'percent', maximumFractionDigits: 1, signDisplay: 'exceptZero' }).format(v);

/** Percentual sem sinal, para usar com "acima"/"abaixo"/"subiu"/"caiu". */
export const pctU = (v: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'percent', maximumFractionDigits: 1 }).format(Math.abs(v));

export const pct0 = (v: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'percent', maximumFractionDigits: 0 }).format(v);

export const LAST_COLLECTION_BR = FUEL_LAST_COLLECTION.split('-').reverse().join('/');

export const ANP_SOURCE_URL =
  'https://www.gov.br/anp/pt-br/centrais-de-conteudo/dados-abertos/serie-historica-de-precos-de-combustiveis';

/** Variação percentual em relação ao mês anterior (null se não houver dado). */
export function monthChange(uf: string, c: Combustivel): number | null {
  const prev = getPreviousFuelPrice(uf, c);
  if (!prev) return null;
  return getFuelPrice(uf, c) / prev - 1;
}

/** Etanol compensa quando custa até 70% da gasolina (rendimento ~70%). */
export function etanolRatio(uf: string): number {
  return getFuelPrice(uf, 'etanol') / getFuelPrice(uf, 'gasolina');
}

/** Licença declarada pela ANP para o conteúdo de gov.br/anp (de onde vêm os dados). */
export const ANP_LICENSE_URL = 'https://creativecommons.org/licenses/by-nd/3.0/deed.pt_BR';

export function datasetJsonLd(name: string, description: string, url: string, uf?: string) {
  const [y, m] = FUEL_PERIOD.split('-').map(Number);
  const lastDay = new Date(y, m, 0).getDate();
  return {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name,
    description,
    url,
    keywords: ['preço gasolina', 'preço etanol', 'preço GNV', 'ANP', 'combustível por estado'],
    creator: {
      '@type': 'Organization',
      name: 'Agência Nacional do Petróleo, Gás Natural e Biocombustíveis (ANP)',
      url: 'https://www.gov.br/anp',
    },
    publisher: { '@type': 'Organization', name: 'CustoKm', url: 'https://custokm.com.br' },
    isBasedOn: ANP_SOURCE_URL,
    temporalCoverage: `${FUEL_PERIOD}-01/${FUEL_PERIOD}-${String(lastDay).padStart(2, '0')}`,
    dateModified: FUEL_LAST_COLLECTION,
    license: ANP_LICENSE_URL,
    // Google aceita só Text ou Place aqui (subtipos como Country/State são rejeitados).
    spatialCoverage: uf
      ? { '@type': 'Place', name: `${UF_NAMES[uf]}, Brasil` }
      : { '@type': 'Place', name: 'Brasil' },
    measurementTechnique: `Média mensal (${FUEL_PERIOD_LABEL}) dos preços de revenda coletados pela ANP em postos de cada estado.`,
    variableMeasured: [
      { '@type': 'PropertyValue', name: 'Gasolina comum', unitText: 'BRL/litro' },
      { '@type': 'PropertyValue', name: 'Etanol hidratado', unitText: 'BRL/litro' },
      { '@type': 'PropertyValue', name: 'GNV', unitText: 'BRL/m³' },
    ],
    inLanguage: 'pt-BR',
    isAccessibleForFree: true,
  };
}

export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: it.url })),
  };
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function Change({ value }: { value: number | null }) {
  if (value == null) return <span className="text-gray-600">—</span>;
  const up = value > 0.0005;
  const down = value < -0.0005;
  return (
    <span className={up ? 'text-red-400' : down ? 'text-green-400' : 'text-gray-500'}>
      {up ? '▲' : down ? '▼' : '='} {pct(value)}
    </span>
  );
}

export const stateName = (uf: string) => UF_NAMES[uf];

/** Preposição correta: "em São Paulo", "no Rio de Janeiro", "na Bahia". */
const PREP: Record<string, string> = {
  AC: 'no', AL: 'em', AM: 'no', AP: 'no', BA: 'na', CE: 'no', DF: 'no', ES: 'no', GO: 'em',
  MA: 'no', MG: 'em', MS: 'em', MT: 'em', PA: 'no', PB: 'na', PE: 'em', PI: 'no', PR: 'no',
  RJ: 'no', RN: 'no', RO: 'em', RR: 'em', RS: 'no', SC: 'em', SE: 'em', SP: 'em', TO: 'no',
};
export const inState = (uf: string) => `${PREP[uf] ?? 'em'} ${UF_NAMES[uf]}`;

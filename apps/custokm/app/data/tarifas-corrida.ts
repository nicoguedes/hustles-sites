/**
 * Tarifas ESTIMADAS de corridas Uber e 99 para o simulador de preço do passageiro.
 *
 * IMPORTANTE — de onde vêm estes números
 * --------------------------------------
 * Uber e 99 NÃO publicam no Brasil uma tabela oficial de tarifa base, preço por km
 * e preço por minuto (a página https://www.uber.com/global/pt-br/price-estimate/
 * só descreve os componentes, sem valores; consultada em 03/12/2026). Por isso os
 * componentes abaixo NÃO são tarifas oficiais: são "tarifas equivalentes" estimadas
 * por regressão (mediana / L1) sobre recibos REAIS de corridas.
 *
 * Fonte dos recibos: Cota para Exercício da Atividade Parlamentar (CEAP) da Câmara
 * dos Deputados, dados abertos. Os deputados anexam o recibo do app em PDF
 * (km, minutos, valor e endereços de partida/chegada).
 *   - Arquivo: https://www.camara.leg.br/cotas/Ano-2026.csv.zip (baixado em 03/12/2026)
 *   - Amostra: 650 PDFs sorteados de mai/2026 a nov/2026 → 397 recibos Uber e 189
 *     recibos 99 com km/min/valor legíveis (corridas de 01/05/2026 a 25/11/2026).
 *   - Complemento para São Paulo: 10 recibos UberX de ago–out/2025 da mesma base
 *     (ex.: https://www.camara.leg.br/cota-parlamentar/documentos/publ/3697/2025/8004030.pdf).
 *
 * Como foi calculado
 *   - Uber: valor = "Preço da viagem" + "Taxa de intermediação" + "Custo fixo"
 *     (o que o passageiro paga antes de cupons/créditos). Sobretaxa de aeroporto
 *     ficou de fora (corridas de aeroporto excluídas do ajuste).
 *   - 99: valor = "Valor da corrida" (antes de descontos).
 *   - Ajuste valor ≈ base + R$/km × km + R$/min × min por categoria, com regressão
 *     de mediana. Isso já embute a tarifa dinâmica "típica" do horário em que as
 *     corridas aconteceram (a maioria em dia útil, horário comercial).
 *   - A faixa (baixo/alto) é o percentil 20 e 80 da razão valor real ÷ valor previsto.
 *   - A tarifa mínima é o valor mais comum das corridas muito curtas (< 2,5 km).
 *
 * Revisar a cada ~6 meses (próxima revisão sugerida: jun/2027).
 */

export const TARIFAS_ATUALIZADAS_EM = 'dez/2026';
export const TARIFAS_PERIODO_AMOSTRA = 'maio a novembro de 2026';

export type AppCorrida = 'uber' | '99';
export type CategoriaId = 'economica' | 'conforto' | 'premium';
export type Confianca = 'alta' | 'média' | 'baixa';

export interface TarifaEstimada {
  /** Nome da categoria no app */
  nome: string;
  /** Parte fixa equivalente por corrida (inclui taxas fixas do app) */
  base: number;
  porKm: number;
  porMin: number;
  /** Valor mínimo típico de uma corrida muito curta */
  minima: number;
  /** Recibos usados no ajuste */
  amostras: number;
  confianca: Confianca;
}

export interface Categoria {
  id: CategoriaId;
  label: string;
  descricao: string;
  uber: TarifaEstimada;
  /** null = sem dados suficientes para estimar com honestidade */
  noventaENove: TarifaEstimada | null;
  /** Nome da categoria da 99 mesmo quando não há estimativa */
  nome99: string;
}

export const CATEGORIAS: Categoria[] = [
  {
    id: 'economica',
    label: 'Econômica',
    descricao: 'UberX / 99Pop',
    // UberX: 150 recibos (mai–nov/2026). 10 km + 20 min ≈ R$ 26 no centro da faixa.
    uber: { nome: 'UberX', base: 3.72, porKm: 1.21, porMin: 0.52, minima: 8.9, amostras: 150, confianca: 'alta' },
    // 99Pop: 116 recibos (mai–nov/2026). A 99 quase não cobra por minuto neste ajuste:
    // o preço acompanha principalmente a distância.
    noventaENove: { nome: '99Pop', base: 4.37, porKm: 1.72, porMin: 0.05, minima: 7.0, amostras: 116, confianca: 'alta' },
    nome99: '99Pop',
  },
  {
    id: 'conforto',
    label: 'Conforto',
    descricao: 'Uber Comfort / 99Plus',
    // Uber Comfort: 85 recibos (mai–nov/2026).
    uber: { nome: 'Uber Comfort', base: 6.98, porKm: 1.83, porMin: 0.5, minima: 12.9, amostras: 85, confianca: 'alta' },
    // 99Plus: só 7 recibos (mai–nov/2026) → confiança baixa. Mínima sem amostra:
    // usada a do 99Pop × 1,2 (premissa, não observada).
    noventaENove: { nome: '99Plus', base: 5.65, porKm: 1.7, porMin: 0.16, minima: 8.4, amostras: 7, confianca: 'baixa' },
    nome99: '99Plus',
  },
  {
    id: 'premium',
    label: 'Premium',
    descricao: 'Uber Black / 99Premier',
    // Uber Black: 67 recibos (mai–nov/2026).
    uber: { nome: 'Uber Black', base: 6.31, porKm: 2.94, porMin: 0.66, minima: 16.9, amostras: 67, confianca: 'alta' },
    // 99Premier: nenhum recibo na amostra e disponível em poucas cidades → sem estimativa.
    noventaENove: null,
    nome99: '99Premier',
  },
];

/**
 * Faixa de variação (percentis 20–80 da razão real ÷ previsto).
 * A 99 tem faixa mais larga porque os recibos dela não trazem a cidade.
 */
export const FAIXA: Record<AppCorrida, { baixo: number; alto: number }> = {
  uber: { baixo: 0.88, alto: 1.2 },
  '99': { baixo: 0.86, alto: 1.3 },
};

export interface Cidade {
  id: string;
  nome: string;
  /** Multiplicador sobre a média nacional (1 = média) */
  fator: number;
  /** Recibos Uber identificados na cidade (todas as categorias, sem aeroporto) */
  amostras: number;
  confianca: Confianca;
}

/**
 * Fator por cidade = mediana da razão valor real ÷ valor previsto pelo modelo
 * nacional, nos recibos Uber com endereço na cidade, encolhida em direção a 1
 * quando a amostra é pequena. Os recibos da 99 não trazem a cidade, então o mesmo
 * fator é aplicado à 99 (premissa: as duas disputam o mesmo mercado local; em
 * Brasília, os 17 recibos 99Pop identificados ficaram 10% abaixo da média, em
 * linha com o fator 0,97 da Uber).
 */
export const CIDADES: Cidade[] = [
  // São Paulo: 18 recibos 2026 (mediana 1,13–1,48 por categoria) + 10 UberX de
  // ago–out/2025 (mediana ~1,35). Ex.: publ/3568/2026/8161911.pdf (18/09/2026).
  { id: 'sao-paulo', nome: 'São Paulo', fator: 1.2, amostras: 28, confianca: 'média' },
  // Rio de Janeiro: 24 recibos (UberX 1,19; Comfort 1,12; Black 1,06).
  // Ex.: publ/3385/2026/8184552.pdf (04/11/2026).
  { id: 'rio-de-janeiro', nome: 'Rio de Janeiro', fator: 1.12, amostras: 24, confianca: 'média' },
  // Belo Horizonte (inclui Confins/Contagem): 57 recibos, mediana 0,97–1,00.
  // Ex.: publ/2235/2026/8161619.pdf (26/09/2026).
  { id: 'belo-horizonte', nome: 'Belo Horizonte', fator: 1.0, amostras: 57, confianca: 'alta' },
  // Brasília: 104 recibos, mediana 0,95–1,01. Ex.: publ/3626/2026/8182914.pdf (12/11/2026).
  { id: 'brasilia', nome: 'Brasília', fator: 0.97, amostras: 104, confianca: 'alta' },
  // Porto Alegre (inclui Canoas): 17 recibos, mediana 1,02–1,20.
  // Ex.: publ/3056/2026/8178578.pdf (16/11/2026).
  { id: 'porto-alegre', nome: 'Porto Alegre', fator: 1.05, amostras: 17, confianca: 'média' },
  // Salvador: 15 recibos, mediana 0,96–1,18. Ex.: publ/161/2026/8163470.pdf (07/10/2026).
  { id: 'salvador', nome: 'Salvador', fator: 1.0, amostras: 15, confianca: 'baixa' },
  // Curitiba: só 6 recibos (mediana 1,19–1,29) → encolhido para 1,10.
  // Ex.: publ/3043/2026/8171690.pdf (14/10/2026).
  { id: 'curitiba', nome: 'Curitiba', fator: 1.1, amostras: 6, confianca: 'baixa' },
  // Média de todos os recibos (inclui cidades sem fator próprio).
  { id: 'outra', nome: 'Outra cidade (média)', fator: 1.0, amostras: 586, confianca: 'média' },
];

export const DINAMICA_OPCOES = [1, 1.2, 1.5, 2] as const;

/** Distâncias da tabela "Quanto custa 5, 10, 15, 20, 30, 50 e 100 km" */
export const DISTANCIAS_TABELA = [5, 10, 15, 20, 30, 50, 100] as const;

export interface Estimativa {
  baixo: number;
  central: number;
  alto: number;
  aplicouMinima: boolean;
}

export function estimarCorrida(
  t: TarifaEstimada,
  app: AppCorrida,
  km: number,
  min: number,
  fatorCidade: number,
  dinamica = 1,
): Estimativa {
  const bruto = t.base + t.porKm * Math.max(0, km) + t.porMin * Math.max(0, min);
  const minima = t.minima * fatorCidade;
  const semDinamica = Math.max(bruto * fatorCidade, minima);
  const central = semDinamica * dinamica;
  return {
    baixo: central * FAIXA[app].baixo,
    central,
    alto: central * FAIXA[app].alto,
    aplicouMinima: bruto * fatorCidade < minima,
  };
}

/**
 * Tempo estimado para a tabela: usa o ritmo urbano informado pelo usuário
 * (min/km) nos primeiros 15 km e ~1 min/km (60 km/h, via expressa/rodovia) no
 * que passar disso. Nos recibos, corridas longas raramente passam de 1,5 min/km.
 */
export function tempoParaDistancia(km: number, minPorKmUrbano: number): number {
  const ritmo = Math.min(Math.max(minPorKmUrbano, 1), 5);
  const urbano = Math.min(km, 15);
  const resto = Math.max(0, km - 15);
  return Math.round(urbano * ritmo + resto * 1);
}

/**
 * Tarifas ESTIMADAS de corridas Uber e 99 para o simulador de preço do passageiro.
 *
 * Os números vêm de ./tarifas.json, gerado automaticamente todo mês por
 * apps/custokm/scripts/tarifas/atualizar.py (workflow .github/workflows/refresh-tarifas.yml).
 * Este arquivo só lê o JSON e mantém a API usada pela interface.
 *
 * IMPORTANTE — de onde vêm estes números
 * --------------------------------------
 * Uber e 99 NÃO publicam no Brasil uma tabela oficial de tarifa base, preço por km
 * e preço por minuto (a página https://www.uber.com/global/pt-br/price-estimate/
 * só descreve os componentes, sem valores; consultada em 03/12/2026). Por isso os
 * componentes NÃO são tarifas oficiais: são "tarifas equivalentes" estimadas por
 * regressão (mediana / L1) sobre recibos REAIS de corridas.
 *
 * Fonte dos recibos: Cota para Exercício da Atividade Parlamentar (CEAP) da Câmara
 * dos Deputados, dados abertos. Os deputados anexam o recibo do app em PDF
 * (km, minutos, valor e endereços de partida/chegada).
 *   - Arquivo: https://www.camara.leg.br/cotas/Ano-AAAA.csv.zip (ano corrente e,
 *     se preciso, o anterior), janela móvel de 6 meses de emissão.
 *   - Amostra: até 800 PDFs sorteados por mês (recibos da 99 têm prioridade por
 *     serem raros). Tamanhos de amostra, período e data de geração ficam no JSON.
 *   - Só números agregados são gravados no repositório (nenhum PDF ou nome).
 *
 * Como é calculado
 *   - Uber: valor = "Preço da viagem" + "Taxa de intermediação" + "Custo fixo"
 *     (o que o passageiro paga antes de cupons/créditos). Corridas com sobretaxa de
 *     aeroporto ficam de fora do ajuste.
 *   - 99: valor = "Valor da corrida" (antes de descontos).
 *   - Ajuste valor ≈ base + R$/km × km + R$/min × min por categoria, com regressão
 *     de mediana (coeficientes não negativos). Isso já embute a tarifa dinâmica
 *     "típica" do horário em que as corridas aconteceram (a maioria em dia útil,
 *     horário comercial). Categorias com poucos recibos (< 16, ex.: 99Plus) usam a
 *     forma da categoria econômica do mesmo app × mediana da razão real ÷ econômica
 *     (campo "metodo": "escala"); com menos de 6 recibos, mantém o valor anterior
 *     ("herdado") ou fica sem estimativa (null).
 *   - A faixa (baixo/alto) é o percentil 20 e 80 da razão valor real ÷ valor previsto.
 *   - A tarifa mínima é o percentil 25 das corridas muito curtas (< 2,5 km).
 *
 * Travas: o script não grava o JSON se UberX ou 99Pop tiverem < 40 recibos, se a
 * taxa de leitura dos recibos cair abaixo de 60%, se o preço de 10 km / 20 min de
 * UberX ou 99Pop variar mais de ±25% ou se algum coeficiente sair da faixa plausível.
 */

import dados from './tarifas.json';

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

export interface Cidade {
  id: string;
  nome: string;
  /** Multiplicador sobre a média nacional (1 = média) */
  fator: number;
  /** Recibos Uber identificados na cidade (todas as categorias, sem aeroporto) */
  amostras: number;
  confianca: Confianca;
}

/** Formato de ./tarifas.json (campos extras do JSON são ignorados aqui). */
interface TarifasJson {
  generatedAt: string;
  /** Mês/ano da geração em PT-BR, ex.: "dez/2026" */
  atualizadoEm: string;
  /** Período das corridas da amostra, ex.: "junho a novembro de 2026" */
  periodoAmostra: string;
  categorias: Record<CategoriaId, { uber: TarifaEstimada; noventaENove: TarifaEstimada | null }>;
  faixa: Record<AppCorrida, { baixo: number; alto: number }>;
  cidades: Cidade[];
}

const TARIFAS = dados as unknown as TarifasJson;

function tarifa(t: TarifaEstimada): TarifaEstimada {
  // Copia só os campos da API (o JSON também traz "metodo"/"herdado").
  const { nome, base, porKm, porMin, minima, amostras, confianca } = t;
  return { nome, base, porKm, porMin, minima, amostras, confianca };
}

export const TARIFAS_ATUALIZADAS_EM: string = TARIFAS.atualizadoEm;
export const TARIFAS_PERIODO_AMOSTRA: string = TARIFAS.periodoAmostra;
export const TARIFAS_GERADAS_EM: string = TARIFAS.generatedAt;

const ROTULOS: Record<CategoriaId, { label: string; descricao: string; nome99: string }> = {
  economica: { label: 'Econômica', descricao: 'UberX / 99Pop', nome99: '99Pop' },
  conforto: { label: 'Conforto', descricao: 'Uber Comfort / 99Plus', nome99: '99Plus' },
  // 99Premier: disponível em poucas cidades; costuma ficar sem recibos → sem estimativa.
  premium: { label: 'Premium', descricao: 'Uber Black / 99Premier', nome99: '99Premier' },
};

export const CATEGORIAS: Categoria[] = (['economica', 'conforto', 'premium'] as const).map((id) => {
  const c = TARIFAS.categorias[id];
  return {
    id,
    ...ROTULOS[id],
    uber: tarifa(c.uber),
    noventaENove: c.noventaENove ? tarifa(c.noventaENove) : null,
  };
});

/**
 * Faixa de variação (percentis 20–80 da razão real ÷ previsto).
 * A 99 tende a ter faixa mais larga porque os recibos dela não trazem a cidade.
 */
export const FAIXA: Record<AppCorrida, { baixo: number; alto: number }> = TARIFAS.faixa;

/**
 * Fator por cidade = mediana da razão valor real ÷ valor previsto pelo modelo
 * nacional, nos recibos Uber com endereço na cidade (região metropolitana), encolhida
 * em direção a 1 quando a amostra é pequena: fator = 1 + (mediana − 1) × n / (n + 10).
 * Os recibos da 99 não trazem a cidade, então o mesmo fator é aplicado à 99
 * (premissa: as duas disputam o mesmo mercado local). "Outra cidade" = média (1,0).
 */
export const CIDADES: Cidade[] = TARIFAS.cidades.map((c) => ({ ...c }));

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

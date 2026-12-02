'use client';

import { useState, useMemo } from 'react';
import { RATES, RATES_DATE_LABEL, fmtTaxa } from '@/app/data/rates';

const PRESETS = [
  { label: 'Selic', taxa: RATES.selic },
  { label: 'CDI', taxa: RATES.cdi },
  { label: 'Poupança', taxa: RATES.poupancaAnual },
  { label: 'IPCA 12m', taxa: RATES.ipca12m },
];

const fmt = (v: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v);

const fmtPct = (v: number) =>
  new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 4 }).format(v);

interface MonthRow {
  mes: number;
  aporte: number;
  juros: number;
  totalInvestido: number;
  totalJuros: number;
  saldo: number;
}

export default function JurosCompostosPage() {
  const [capital, setCapital] = useState(1000);
  const [aporteMensal, setAporteMensal] = useState(500);
  const [taxa, setTaxa] = useState(1);
  const [tipoTaxa, setTipoTaxa] = useState<'mensal' | 'anual'>('mensal');
  const [meses, setMeses] = useState(60);

  const resultado = useMemo(() => {
    const taxaMensal =
      tipoTaxa === 'mensal' ? taxa / 100 : Math.pow(1 + taxa / 100, 1 / 12) - 1;

    const tabela: MonthRow[] = [];
    let saldo = capital;
    let totalJuros = 0;

    for (let m = 1; m <= meses; m++) {
      const juros = saldo * taxaMensal;
      saldo += juros + aporteMensal;
      totalJuros += juros;
      const totalInvestido = capital + aporteMensal * m;

      tabela.push({
        mes: m,
        aporte: aporteMensal,
        juros,
        totalInvestido,
        totalJuros,
        saldo,
      });
    }

    const totalInvestido = capital + aporteMensal * meses;

    return {
      montante: saldo,
      totalInvestido,
      totalJuros,
      taxaMensal: taxaMensal * 100,
      tabela,
    };
  }, [capital, aporteMensal, taxa, tipoTaxa, meses]);

  const inputClass =
    'w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500';

  const [showTable, setShowTable] = useState(false);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Calculadora de Juros Compostos - CalculePro',
            url: 'https://calculepro.com.br/calculadoras/juros-compostos',
            description:
              'Calcule juros compostos com aportes mensais. Simule investimentos com gráfico e tabela detalhada.',
            applicationCategory: 'FinanceApplication',
            operatingSystem: 'Web',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' },
            inLanguage: 'pt-BR',
          }),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: [
              {
                '@type': 'Question',
                name: 'O que são juros compostos?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Juros compostos são juros calculados sobre o valor principal mais os juros acumulados de períodos anteriores. Diferente dos juros simples, onde os juros incidem apenas sobre o capital inicial, nos juros compostos há o efeito de "juros sobre juros", o que faz o dinheiro crescer de forma exponencial ao longo do tempo.',
                },
              },
              {
                '@type': 'Question',
                name: 'Qual a fórmula dos juros compostos?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'A fórmula dos juros compostos é M = C × (1 + i)^n, onde M é o montante final, C é o capital inicial, i é a taxa de juros por período e n é o número de períodos. Para investimentos com aportes mensais regulares, o cálculo é feito mês a mês, somando o aporte antes de aplicar os juros do próximo período.',
                },
              },
              {
                '@type': 'Question',
                name: 'Como converter taxa anual para mensal?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Para converter taxa anual para mensal em juros compostos, use a fórmula: taxa mensal = (1 + taxa anual)^(1/12) - 1. Por exemplo, uma taxa anual de 12% equivale a aproximadamente 0,9489% ao mês, e não 1% (que seria juros simples). Esta calculadora faz a conversão automaticamente.',
                },
              },
              {
                '@type': 'Question',
                name: 'Como os aportes mensais afetam o resultado?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Aportes mensais regulares potencializam enormemente o efeito dos juros compostos. Mesmo pequenos valores investidos mensalmente, ao longo de muitos anos, podem gerar montantes significativos. Isso acontece porque cada aporte passa a render juros, que por sua vez rendem mais juros nos períodos seguintes.',
                },
              },
            ],
          }),
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white font-display">
          Calculadora de Juros Compostos
        </h1>
        <p className="mt-2 text-gray-500 dark:text-gray-400">
          Simule investimentos com juros compostos e aportes mensais. Veja o crescimento mês a mês.
        </p>

        {/* Inputs */}
        <div className="mt-8 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Capital inicial (R$)
              </label>
              <input
                type="number"
                className={inputClass}
                value={capital}
                onChange={(e) => setCapital(Number(e.target.value))}
                min={0}
                step={100}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Aporte mensal (R$)
              </label>
              <input
                type="number"
                className={inputClass}
                value={aporteMensal}
                onChange={(e) => setAporteMensal(Number(e.target.value))}
                min={0}
                step={50}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Taxa de juros (%)
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  className={inputClass}
                  value={taxa}
                  onChange={(e) => setTaxa(Number(e.target.value))}
                  min={0}
                  step={0.01}
                />
                <select
                  className="rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-3 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  value={tipoTaxa}
                  onChange={(e) => setTipoTaxa(e.target.value as 'mensal' | 'anual')}
                >
                  <option value="mensal">ao mês</option>
                  <option value="anual">ao ano</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Período (meses)
              </label>
              <input
                type="number"
                className={inputClass}
                value={meses}
                onChange={(e) => setMeses(Math.max(1, Math.min(600, Number(e.target.value))))}
                min={1}
                max={600}
              />
              <p className="text-xs text-gray-400 mt-1">
                {Math.floor(meses / 12)} ano{Math.floor(meses / 12) !== 1 ? 's' : ''}{meses % 12 > 0 ? ` e ${meses % 12} ${meses % 12 === 1 ? 'mês' : 'meses'}` : ''}
              </p>
            </div>
          </div>

          {tipoTaxa === 'anual' && (
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Taxa mensal equivalente: <strong>{fmtPct(resultado.taxaMensal)}%</strong> ao mês
            </p>
          )}

          <div className="mt-4">
            <p className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-2">
              Usar uma taxa de referência (% ao ano, Banco Central, {RATES_DATE_LABEL}):
            </p>
            <div className="flex flex-wrap gap-2">
              {PRESETS.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => {
                    setTaxa(p.taxa);
                    setTipoTaxa('anual');
                  }}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900"
                >
                  {p.label} {fmtTaxa(p.taxa)}%
                </button>
              ))}
            </div>
            <p className="text-xs text-gray-400 mt-2">
              Taxas brutas, antes do Imposto de Renda (exceto poupança, que é isenta para pessoa física).
            </p>
          </div>
        </div>

        {/* Results */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-indigo-600 to-violet-600 rounded-2xl p-6 text-white">
            <p className="text-sm font-medium text-indigo-100">Montante final</p>
            <p className="text-3xl sm:text-4xl font-extrabold mt-1">{fmt(resultado.montante)}</p>
          </div>
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6">
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Total investido</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
              {fmt(resultado.totalInvestido)}
            </p>
          </div>
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6">
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Total em juros</p>
            <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">
              {fmt(resultado.totalJuros)}
            </p>
            <p className="text-xs text-gray-400 mt-1">
              {resultado.totalInvestido > 0
                ? `${fmtPct((resultado.totalJuros / resultado.totalInvestido) * 100)}% do investido`
                : ''}
            </p>
          </div>
        </div>

        {/* Visual bar */}
        <div className="mt-6 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6">
          <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
            Composição do montante
          </p>
          <div className="flex rounded-full overflow-hidden h-6">
            <div
              className="bg-indigo-500 transition-all duration-500"
              style={{
                width: `${resultado.montante > 0 ? (resultado.totalInvestido / resultado.montante) * 100 : 50}%`,
              }}
            />
            <div
              className="bg-emerald-500 transition-all duration-500"
              style={{
                width: `${resultado.montante > 0 ? (resultado.totalJuros / resultado.montante) * 100 : 50}%`,
              }}
            />
          </div>
          <div className="flex justify-between mt-2 text-xs text-gray-500 dark:text-gray-400">
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 rounded-full bg-indigo-500 inline-block" />
              Investido ({resultado.montante > 0 ? fmtPct((resultado.totalInvestido / resultado.montante) * 100) : '0'}%)
            </span>
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block" />
              Juros ({resultado.montante > 0 ? fmtPct((resultado.totalJuros / resultado.montante) * 100) : '0'}%)
            </span>
          </div>
        </div>

        {/* Monthly table toggle */}
        <div className="mt-6">
          <button
            onClick={() => setShowTable(!showTable)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
          >
            <svg
              className={`w-4 h-4 transition-transform ${showTable ? 'rotate-90' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            {showTable ? 'Ocultar' : 'Ver'} tabela mês a mês
          </button>

          {showTable && (
            <div className="mt-4 overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-800">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 dark:bg-gray-900 text-gray-600 dark:text-gray-400">
                    <th className="px-4 py-3 text-left font-medium">Mês</th>
                    <th className="px-4 py-3 text-right font-medium">Aporte</th>
                    <th className="px-4 py-3 text-right font-medium">Juros</th>
                    <th className="px-4 py-3 text-right font-medium">Total investido</th>
                    <th className="px-4 py-3 text-right font-medium">Total juros</th>
                    <th className="px-4 py-3 text-right font-medium">Saldo</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                  {resultado.tabela.map((row) => (
                    <tr
                      key={row.mes}
                      className="hover:bg-gray-50 dark:hover:bg-gray-900/50 text-gray-700 dark:text-gray-300"
                    >
                      <td className="px-4 py-2">{row.mes}</td>
                      <td className="px-4 py-2 text-right">{fmt(row.aporte)}</td>
                      <td className="px-4 py-2 text-right text-emerald-600 dark:text-emerald-400">
                        {fmt(row.juros)}
                      </td>
                      <td className="px-4 py-2 text-right">{fmt(row.totalInvestido)}</td>
                      <td className="px-4 py-2 text-right text-emerald-600 dark:text-emerald-400">
                        {fmt(row.totalJuros)}
                      </td>
                      <td className="px-4 py-2 text-right font-medium">{fmt(row.saldo)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* SEO Content */}
        <div className="prose prose-gray dark:prose-invert max-w-none mt-10">
          <h2>O que são juros compostos?</h2>
          <p>
            Juros compostos, também conhecidos como &quot;juros sobre juros&quot;, são a forma de
            cálculo de juros em que a taxa incide não apenas sobre o capital inicial, mas também
            sobre os juros acumulados em períodos anteriores. Este mecanismo é a base de
            praticamente todos os investimentos financeiros modernos, desde a caderneta de poupança
            até aplicações em CDB, Tesouro Direto, fundos de investimento e ações.
          </p>
          <p>
            A grande diferença em relação aos juros simples é o efeito exponencial: enquanto nos
            juros simples o valor cresce de forma linear (sempre o mesmo valor a cada período), nos
            juros compostos o crescimento é cada vez mais acelerado. Quanto maior o prazo e a taxa,
            mais impressionante é esse efeito — é por isso que Albert Einstein supostamente chamou
            os juros compostos de &quot;a oitava maravilha do mundo&quot;.
          </p>

          <h2>A fórmula dos juros compostos</h2>
          <p>A fórmula básica dos juros compostos é:</p>
          <p className="text-center text-lg font-semibold">
            M = C &times; (1 + i)<sup>n</sup>
          </p>
          <ul>
            <li><strong>M</strong> — montante final (capital + juros)</li>
            <li><strong>C</strong> — capital inicial investido</li>
            <li><strong>i</strong> — taxa de juros por período (em decimal)</li>
            <li><strong>n</strong> — número de períodos</li>
          </ul>
          <p>
            Quando há aportes mensais regulares (PMT), o cálculo é feito iterativamente: a cada mês,
            aplica-se a taxa sobre o saldo acumulado e soma-se o novo aporte. A fórmula fechada para
            aportes regulares é: M = C &times; (1 + i)<sup>n</sup> + PMT &times; [((1 + i)<sup>n</sup> &minus; 1) / i].
            Nossa calculadora faz esse cálculo mês a mês, mostrando a evolução detalhada do seu investimento.
          </p>

          <h2>Como converter taxa anual para mensal</h2>
          <p>
            Um erro muito comum é dividir a taxa anual por 12 para obter a taxa mensal. Isso só
            funciona para juros simples. No regime de juros compostos, a conversão correta utiliza a
            fórmula:
          </p>
          <p className="text-center text-lg font-semibold">
            i<sub>mensal</sub> = (1 + i<sub>anual</sub>)<sup>1/12</sup> &minus; 1
          </p>
          <p>
            Por exemplo, uma taxa anual de 12% equivale a aproximadamente 0,9489% ao mês em juros
            compostos — e não 1% como seria na divisão simples. Essa diferença pode parecer pequena,
            mas ao longo de anos impacta significativamente o resultado. Nossa calculadora faz essa
            conversão automaticamente quando você seleciona &quot;ao ano&quot;.
          </p>

          <h2>O poder dos aportes mensais</h2>
          <p>
            Aportes mensais regulares são o segredo para acumular patrimônio com juros compostos.
            Mesmo quem não tem um grande capital inicial pode construir uma reserva financeira
            significativa com disciplina e constância. Considere o seguinte exemplo:
          </p>
          <ul>
            <li>Capital inicial: R$ 1.000</li>
            <li>Aporte mensal: R$ 500</li>
            <li>Taxa: 1% ao mês (aproximadamente 12,68% ao ano)</li>
            <li>Prazo: 10 anos (120 meses)</li>
          </ul>
          <p>
            Nesse cenário, o total investido seria R$ 61.000, mas o montante final seria
            aproximadamente R$ 115.019 — quase o dobro do valor investido, com mais de R$ 54.000
            apenas em juros. Quanto maior o prazo, mais impressionante é o resultado: em 20 anos,
            o mesmo cenário geraria mais de R$ 490.000.
          </p>

          <h2>Aplicações práticas</h2>
          <h3>Investimentos</h3>
          <p>
            A calculadora de juros compostos é essencial para planejar qualquer investimento de
            longo prazo. Use-a para simular aplicações em CDB (que normalmente rendem um percentual
            do CDI), Tesouro Direto (IPCA+ ou Selic), fundos de investimento, previdência privada
            ou até mesmo a poupança. Compare diferentes cenários alterando a taxa e o prazo para
            encontrar a melhor estratégia para seus objetivos.
          </p>

          <h3>Taxas de referência atuais</h3>
          <p>
            Segundo o Banco Central, em {RATES_DATE_LABEL} a meta da taxa Selic estava em {fmtTaxa(RATES.selic)}% ao ano
            e o CDI em {fmtTaxa(RATES.cdi)}% ao ano. A poupança rendia o equivalente a {fmtTaxa(RATES.poupancaAnual)}% ao ano
            (0,5% ao mês + TR, regra válida enquanto a Selic estiver acima de 8,5%) e a inflação medida pelo IPCA
            acumulava {fmtTaxa(RATES.ipca12m)}% em 12 meses. Um CDB que paga 100% do CDI rende, portanto, cerca de
            {' '}{fmtTaxa(RATES.cdi)}% ao ano antes do Imposto de Renda, que vai de 22,5% (até 180 dias) a 15% (acima de
            720 dias). Para saber o ganho real, desconte a inflação: o rendimento real aproximado é
            (1 + taxa) ÷ (1 + IPCA) − 1. Os botões acima preenchem a calculadora com essas taxas, atualizadas a
            cada publicação do site.
          </p>

          <h3>Financiamentos e dívidas</h3>
          <p>
            Os juros compostos também atuam contra você em financiamentos, empréstimos e dívidas
            de cartão de crédito. Entender como eles funcionam ajuda a tomar decisões mais
            conscientes: uma dívida no cartão a 15% ao mês dobra em cerca de 5 meses. Use
            esta calculadora para visualizar o crescimento de dívidas e entender a urgência de
            quitá-las o mais rápido possível.
          </p>

          <h3>Aposentadoria</h3>
          <p>
            Planejar a aposentadoria é uma das aplicações mais importantes dos juros compostos.
            Quanto mais cedo você começar a investir, menor o esforço necessário graças ao tempo
            composto. Uma pessoa que começa a investir R$ 300 por mês aos 25 anos terá um resultado
            drasticamente superior a quem começa aos 40, mesmo investindo valores maiores.
          </p>

          <h2>Dicas para maximizar seus rendimentos</h2>
          <ul>
            <li>
              <strong>Comece o quanto antes:</strong> O tempo é o maior aliado dos juros compostos.
              Cada mês a mais faz diferença.
            </li>
            <li>
              <strong>Seja consistente:</strong> Aportes mensais regulares, mesmo pequenos, geram
              resultados impressionantes no longo prazo.
            </li>
            <li>
              <strong>Reinvista os rendimentos:</strong> Não resgate os juros — deixe-os compor
              para potencializar o efeito exponencial.
            </li>
            <li>
              <strong>Compare taxas:</strong> Uma diferença de 0,5% ao mês pode representar
              dezenas de milhares de reais ao longo de 10 ou 20 anos.
            </li>
            <li>
              <strong>Considere a inflação:</strong> Para calcular o ganho real, subtraia a inflação
              da taxa de rendimento. Um investimento que rende 10% ao ano com inflação de 5% tem
              ganho real de aproximadamente 4,76%.
            </li>
          </ul>

          <h2>Perguntas frequentes</h2>

          <details className="group">
            <summary className="cursor-pointer font-semibold text-gray-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400">
              O que são juros compostos?
            </summary>
            <p className="mt-2">
              Juros compostos são juros calculados sobre o capital inicial mais os juros acumulados
              anteriormente. Diferente dos juros simples, os juros compostos geram crescimento
              exponencial porque há &quot;juros sobre juros&quot;. É o sistema utilizado em
              praticamente todos os investimentos e empréstimos do mercado financeiro.
            </p>
          </details>

          <details className="group">
            <summary className="cursor-pointer font-semibold text-gray-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400">
              Qual a fórmula dos juros compostos?
            </summary>
            <p className="mt-2">
              A fórmula é M = C &times; (1 + i)<sup>n</sup>, onde M é o montante, C é o capital,
              i é a taxa por período e n é o número de períodos. Para investimentos com aportes
              mensais, cada aporte é somado ao saldo antes do cálculo dos juros do próximo mês.
            </p>
          </details>

          <details className="group">
            <summary className="cursor-pointer font-semibold text-gray-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400">
              Como converter taxa anual em mensal?
            </summary>
            <p className="mt-2">
              Use a fórmula: taxa mensal = (1 + taxa anual)<sup>1/12</sup> &minus; 1. Por exemplo,
              12% ao ano equivale a cerca de 0,9489% ao mês. Nunca divida por 12 — isso só funciona
              em juros simples e dará um resultado incorreto.
            </p>
          </details>

          <details className="group">
            <summary className="cursor-pointer font-semibold text-gray-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400">
              Qual a diferença entre juros simples e compostos?
            </summary>
            <p className="mt-2">
              Nos juros simples, a taxa incide sempre sobre o valor original. Nos juros compostos,
              a taxa incide sobre o valor acumulado (capital + juros anteriores). Em prazos curtos
              a diferença é pequena, mas em prazos longos os juros compostos geram resultados
              muito superiores.
            </p>
          </details>

          <details className="group">
            <summary className="cursor-pointer font-semibold text-gray-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400">
              Como os aportes mensais afetam o resultado?
            </summary>
            <p className="mt-2">
              Aportes mensais regulares potencializam enormemente o efeito dos juros compostos.
              Cada aporte passa a render juros nos períodos seguintes, criando um efeito cascata.
              Investir R$ 500 por mês durante 20 anos a 1% ao mês gera um montante muito maior
              do que investir R$ 120.000 de uma vez pelo mesmo período, porque o dinheiro
              investido no início tem mais tempo para compor.
            </p>
          </details>
        </div>
      </div>
    </>
  );
}

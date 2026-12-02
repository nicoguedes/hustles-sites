'use client';

import { useState, useMemo } from 'react';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import rates from '../../data/rates.json';

// Taxas de referência (BCB/SGS), atualizadas no prebuild por scripts/fetch-rates.mjs.
const fmtPct = (v: number) => v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const CDI = rates.cdi.valor;
const CDI_MENSAL = (Math.pow(1 + CDI / 100, 1 / 12) - 1) * 100;
const RATES_REF = new Date(rates.atualizadoEm + 'T12:00:00').toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });

// FAQ única: usada no texto visível e no JSON-LD (o FAQPage precisa refletir o conteúdo da página).
const FAQS: { q: string; a: string }[] = [
  {
    q: 'Como funciona a fórmula dos juros compostos?',
    a: 'A fórmula é M = C(1+i)^t, onde M é o montante final, C o capital inicial, i a taxa por período e t o número de períodos. Quando há aportes mensais, soma-se PMT × [((1+i)^n − 1) / i].',
  },
  {
    q: 'Posso usar para simular CDB e Tesouro Direto?',
    a: 'Sim. Basta usar a taxa líquida do investimento (já com IR descontado) e o prazo desejado. A calculadora mostra montante, total investido e juros gerados.',
  },
  {
    q: 'Como converter taxa anual em mensal?',
    a: 'A calculadora faz a conversão automaticamente quando você marca "anual". A fórmula correta é (1 + i_anual)^(1/12) − 1, e não simplesmente dividir por 12.',
  },
  {
    q: 'Como converter taxa CDI para mensal?',
    a: `Se um CDB rende 100% do CDI e o CDI está em ${fmtPct(CDI)}% a.a. (referência de ${RATES_REF}, segundo o Banco Central), converta para mensal usando (1 + ${(CDI / 100).toLocaleString('pt-BR', { maximumFractionDigits: 4 })})^(1/12) − 1 ≈ ${fmtPct(CDI_MENSAL)}% a.m. Não basta dividir ${fmtPct(CDI)} por 12.`,
  },
  {
    q: 'Os valores consideram inflação?',
    a: `Não. Os valores apresentados são nominais. Para o resultado real, desconte a inflação do período — o IPCA acumulado em 12 meses estava em ${fmtPct(rates.ipca.valor)}% na última divulgação do Banco Central.`,
  },
  {
    q: 'Devo informar a taxa bruta ou líquida?',
    a: 'Use a taxa líquida (já com IR descontado) para resultados realistas. No Tesouro IPCA, por exemplo, considere a alíquota de IR aplicável ao prazo do título.',
  },
  {
    q: 'Por que a tabela mês a mês não aparece em prazos longos?',
    a: 'Para preservar a performance, a tabela detalhada só é exibida para períodos de até 120 meses (10 anos). Para prazos maiores, use os cards de resumo no topo.',
  },
];

const fmtBRL = (v: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v);

type TaxaTipo = 'mensal' | 'anual';
type PeriodoTipo = 'meses' | 'anos';

export default function JurosCompostosPage() {
  const [capital, setCapital] = useState(10000);
  const [taxa, setTaxa] = useState(1);
  const [taxaTipo, setTaxaTipo] = useState<TaxaTipo>('mensal');
  const [periodo, setPeriodo] = useState(12);
  const [periodoTipo, setPeriodoTipo] = useState<PeriodoTipo>('meses');
  const [aporte, setAporte] = useState(0);
  const [showTable, setShowTable] = useState(false);

  const result = useMemo(() => {
    // Limita a 100 anos (1.200 meses): prazos absurdos travavam o navegador no laço abaixo.
    const meses = Math.min(1200, Math.max(0, Math.floor(periodoTipo === 'meses' ? periodo : periodo * 12) || 0));
    const iMensal =
      taxaTipo === 'mensal'
        ? taxa / 100
        : Math.pow(1 + taxa / 100, 1 / 12) - 1;

    const rows: Array<{ mes: number; saldo: number; juros: number; aportes: number }> = [];
    let saldo = capital;
    let totalJuros = 0;
    let totalAportes = capital;

    for (let m = 1; m <= meses; m++) {
      const jurosMes = saldo * iMensal;
      saldo += jurosMes;
      saldo += aporte;
      totalJuros += jurosMes;
      totalAportes += aporte;
      rows.push({ mes: m, saldo, juros: totalJuros, aportes: totalAportes });
    }

    return {
      meses,
      iMensal,
      montante: saldo,
      totalAportado: totalAportes,
      totalJuros,
      rows,
    };
  }, [capital, taxa, taxaTipo, periodo, periodoTipo, aporte]);

  const inputClass =
    'w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-4 py-3 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500';

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Calculadora de Juros Compostos - GeradorFacil',
            url: 'https://geradorfacil.com/calculadoras/juros-compostos',
            description:
              'Calcule juros compostos com fórmula M = C(1+i)^t e aportes mensais.',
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
            '@type': 'HowTo',
            name: 'Como calcular juros compostos',
            description: 'Passo a passo para usar a calculadora de juros compostos.',
            step: [
              { '@type': 'HowToStep', position: 1, name: 'Passo 1', text: 'Informe o capital inicial em reais' },
              { '@type': 'HowToStep', position: 2, name: 'Passo 2', text: 'Defina a taxa de juros e se ela é mensal ou anual' },
              { '@type': 'HowToStep', position: 3, name: 'Passo 3', text: 'Escolha o período em meses ou anos' },
              { '@type': 'HowToStep', position: 4, name: 'Passo 4', text: 'Adicione um aporte mensal opcional e veja o resultado' },
            ],
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: FAQS.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
          }),
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[
          { name: 'Início', href: '/' },
          { name: 'Calculadoras', href: '/calculadoras' },
          { name: 'Juros Compostos', href: '/calculadoras/juros-compostos' },
        ]} />

        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Calculadora de Juros Compostos
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Simule rendimentos com a fórmula M = C(1+i)^t e aportes mensais opcionais.
          </p>
        </header>

        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 mb-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Capital inicial (R$)
              </label>
              <input
                type="number"
                min={0}
                step={100}
                value={capital}
                onChange={(e) => setCapital(Number(e.target.value))}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Aporte mensal (R$)
              </label>
              <input
                type="number"
                min={0}
                step={50}
                value={aporte}
                onChange={(e) => setAporte(Number(e.target.value))}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Taxa de juros (%)
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  min={0}
                  step={0.01}
                  value={taxa}
                  onChange={(e) => setTaxa(Number(e.target.value))}
                  className={inputClass}
                />
                <select
                  value={taxaTipo}
                  onChange={(e) => setTaxaTipo(e.target.value as TaxaTipo)}
                  className="rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-sm px-3"
                >
                  <option value="mensal">a.m.</option>
                  <option value="anual">a.a.</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Período
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  min={1}
                  step={1}
                  value={periodo}
                  onChange={(e) => setPeriodo(Number(e.target.value))}
                  className={inputClass}
                />
                <select
                  value={periodoTipo}
                  onChange={(e) => setPeriodoTipo(e.target.value as PeriodoTipo)}
                  className="rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-sm px-3"
                >
                  <option value="meses">meses</option>
                  <option value="anos">anos</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="bg-gradient-to-br from-emerald-500 to-teal-600 text-white rounded-2xl p-6">
            <p className="text-xs font-semibold uppercase tracking-wider opacity-90">
              Montante final
            </p>
            <p className="mt-2 text-3xl font-extrabold">{fmtBRL(result.montante)}</p>
          </div>
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              Total investido
            </p>
            <p className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">
              {fmtBRL(result.totalAportado)}
            </p>
          </div>
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              Total de juros
            </p>
            <p className="mt-2 text-2xl font-bold text-emerald-600 dark:text-emerald-400">
              {fmtBRL(result.totalJuros)}
            </p>
          </div>
        </div>

        {result.meses <= 120 && (
          <div className="mb-10">
            <button
              onClick={() => setShowTable((v) => !v)}
              className="text-sm font-medium text-emerald-600 dark:text-emerald-400 hover:underline"
            >
              {showTable ? 'Ocultar' : 'Ver'} evolução mês a mês
            </button>
            {showTable && (
              <div className="mt-3 overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-800">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 dark:bg-gray-800">
                    <tr>
                      <th className="text-left px-4 py-2 font-semibold text-gray-700 dark:text-gray-300">Mês</th>
                      <th className="text-right px-4 py-2 font-semibold text-gray-700 dark:text-gray-300">Saldo</th>
                      <th className="text-right px-4 py-2 font-semibold text-gray-700 dark:text-gray-300">Juros acum.</th>
                      <th className="text-right px-4 py-2 font-semibold text-gray-700 dark:text-gray-300">Aportes acum.</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.rows.map((r) => (
                      <tr key={r.mes} className="border-t border-gray-100 dark:border-gray-800">
                        <td className="px-4 py-2 text-gray-600 dark:text-gray-400">{r.mes}</td>
                        <td className="px-4 py-2 text-right text-gray-900 dark:text-white">{fmtBRL(r.saldo)}</td>
                        <td className="px-4 py-2 text-right text-emerald-600 dark:text-emerald-400">{fmtBRL(r.juros)}</td>
                        <td className="px-4 py-2 text-right text-gray-600 dark:text-gray-400">{fmtBRL(r.aportes)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        <div className="prose prose-gray dark:prose-invert max-w-none">
          <h2>Como funcionam os juros compostos</h2>
          <p>
            Os juros compostos são a base de quase todo investimento de renda
            fixa brasileiro. A cada período, o juro é somado ao capital e passa
            a render junto — é o famoso efeito "juros sobre juros". A fórmula
            M = C × (1 + i)^t calcula o montante final M a partir do capital
            inicial C, da taxa i por período e do número de períodos t. Quando
            você faz aportes regulares, soma-se a fórmula da série uniforme
            PMT × [((1+i)^n − 1) / i].
          </p>

          <h2>Exemplo prático: poupando para aposentadoria</h2>
          <p>
            Imagine investir R$ 500 por mês a 0,8% ao mês durante 30 anos (360
            meses). Ao final do período, o saldo será de aproximadamente R$
            1,04 milhão — sendo R$ 180 mil de aportes e cerca de R$ 858 mil de
            juros acumulados. O efeito é tão poderoso que mais de 80% do patrimônio
            vem dos juros, não dos aportes. É por isso que começar cedo, mesmo
            com pouco, faz tanta diferença.
          </p>

          <h2>Aplicações mais comuns</h2>
          <p>
            Esta calculadora serve para diversos cenários reais do mercado
            brasileiro. Em CDBs e Tesouro Direto, use a taxa líquida (já com
            IR e taxa de custódia descontados) e o prazo de aplicação. Para
            poupança, use 0,5% a.m. + TR (atualmente próxima de zero) ou
            70% da Selic quando ela está abaixo de 8,5% a.a. (com a meta Selic em{' '}
            {fmtPct(rates.selic.valor)}% a.a. na última atualização do Banco Central, vale a
            regra de {rates.selic.valor > 8.5 ? '0,5% a.m. + TR' : '70% da Selic + TR'}). Para fundos de
            investimento, considere a rentabilidade média histórica menos
            taxa de administração. Em todos os casos, o resultado mostra o
            quanto seu dinheiro pode crescer com disciplina e tempo.
          </p>

          <h2>Diferença para juros simples</h2>
          <p>
            Nos juros simples, o juro só incide sobre o capital inicial,
            sem capitalização. Isso resulta em um crescimento linear, não
            exponencial. No exemplo de R$ 10.000 a 1% a.m. por 12 meses, os
            juros simples renderiam apenas R$ 1.200, contra R$ 1.268 dos juros
            compostos. A diferença parece pequena no curto prazo, mas em 30
            anos, R$ 10.000 a 1% a.m. com juros simples renderiam R$ 36 mil,
            enquanto com juros compostos o valor seria R$ 359 mil.
          </p>

          <h2>Dicas para investir melhor</h2>
          <p>
            Algumas práticas potencializam o efeito dos juros compostos: comece
            o quanto antes (cada ano de atraso reduz drasticamente o
            patrimônio final), faça aportes regulares automatizados, prefira
            investimentos de juros sobre juros (renda fixa) e reinvista todos
            os rendimentos em vez de sacar. Evite movimentar o capital com
            frequência — interromper a capitalização prejudica enormemente o
            resultado final. Para entender melhor a teoria, veja nosso{' '}
            <a href="/guia/como-calcular-juros-compostos">guia completo de juros compostos</a>.
          </p>

          <h2>Perguntas frequentes</h2>
          {FAQS.map((f) => (
            <div key={f.q}>
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

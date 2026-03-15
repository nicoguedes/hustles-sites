'use client';

import { useState, useMemo } from 'react';
import { calcINSS, calcIRRF, IR_DEDUCAO_DEPENDENTE, TAX_VERSION, MoneyInput } from '@hustles/ui';

const fmt = (v: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v);

export default function FeriasPage() {
  const [salario, setSalario] = useState(5000);
  const [diasFerias, setDiasFerias] = useState(30);
  const [abonoPecuniario, setAbonoPecuniario] = useState(false);
  const [dependentes, setDependentes] = useState(0);

  const resultado = useMemo(() => {
    const salarioDia = salario / 30;

    // Férias (proporcional aos dias)
    const diasGozados = abonoPecuniario ? diasFerias - 10 : diasFerias;
    const valorFerias = salarioDia * diasGozados;
    const tercoFerias = valorFerias / 3;

    // Abono pecuniário (vender 10 dias)
    const valorAbono = abonoPecuniario ? salarioDia * 10 : 0;
    const tercoAbono = valorAbono / 3;

    // Total bruto
    const totalBruto = valorFerias + tercoFerias + valorAbono + tercoAbono;

    // Descontos (INSS e IRRF incidem sobre férias + 1/3, excluindo abono pecuniário)
    const baseINSS = valorFerias + tercoFerias;
    const inss = calcINSS(baseINSS);
    const baseIR = baseINSS - inss - IR_DEDUCAO_DEPENDENTE * dependentes;
    const irrf = calcIRRF(Math.max(0, baseIR));

    const totalDescontos = inss + irrf;
    const totalLiquido = totalBruto - totalDescontos;

    return {
      valorFerias,
      tercoFerias,
      valorAbono,
      tercoAbono,
      totalBruto,
      inss,
      irrf,
      baseIR: Math.max(0, baseIR),
      totalDescontos,
      totalLiquido,
      diasGozados,
    };
  }, [salario, diasFerias, abonoPecuniario, dependentes]);

  const inputClass =
    'w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500';

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Calculadora de Férias - CalculePro',
            url: 'https://calculepro.com.br/calculadoras/ferias',
            description: 'Calcule o valor líquido das suas férias CLT com descontos.',
            applicationCategory: 'UtilitiesApplication',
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
                name: 'Como calcular o valor das férias CLT?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'O valor das férias é o salário proporcional aos dias de gozo, acrescido de 1/3 constitucional. Sobre esse total incidem descontos de INSS e IRRF. Por exemplo, para 30 dias de férias com salário de R$ 3.000, o bruto é R$ 3.000 + R$ 1.000 (1/3) = R$ 4.000, menos os descontos.',
                },
              },
              {
                '@type': 'Question',
                name: 'O que é o abono pecuniário de férias?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'O abono pecuniário é o direito de vender até 1/3 das férias (10 dias) ao empregador. O valor do abono e seu respectivo 1/3 são isentos de INSS e IRRF, o que pode tornar essa opção financeiramente vantajosa para o trabalhador.',
                },
              },
              {
                '@type': 'Question',
                name: 'Quando tenho direito a férias?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Todo trabalhador com carteira assinada (CLT) adquire o direito a 30 dias de férias remuneradas após completar 12 meses de trabalho (período aquisitivo). O empregador tem mais 12 meses (período concessivo) para conceder as férias, sob pena de pagá-las em dobro.',
                },
              },
              {
                '@type': 'Question',
                name: 'Posso dividir as férias em períodos?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Sim. Desde a reforma trabalhista de 2017, as férias podem ser fracionadas em até 3 períodos, desde que um deles tenha no mínimo 14 dias corridos e os demais tenham no mínimo 5 dias corridos cada. O fracionamento precisa ser acordado entre empregado e empregador.',
                },
              },
            ],
          }),
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Calculadora de Férias
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Calcule o valor líquido das suas férias CLT com abono de 1/3 e descontos. Tabelas atualizadas para {TAX_VERSION}.
          </p>
        </div>

        {/* Inputs */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 mb-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Salário bruto mensal
              </label>
              <MoneyInput value={salario} onChange={setSalario} locale="pt-BR" className={inputClass} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Dias de férias
              </label>
              <select
                value={diasFerias}
                onChange={(e) => setDiasFerias(Number(e.target.value))}
                className={inputClass}
              >
                <option value={30}>30 dias</option>
                <option value={20}>20 dias</option>
                <option value={15}>15 dias (mínimo permitido)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Dependentes (IR)
              </label>
              <input type="number" min={0} max={10} value={dependentes} onChange={(e) => setDependentes(Number(e.target.value))} className={inputClass} />
            </div>
          </div>
          <div className="mt-4">
            <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 cursor-pointer">
              <input
                type="checkbox"
                checked={abonoPecuniario}
                onChange={(e) => setAbonoPecuniario(e.target.checked)}
                className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
              />
              Vender 10 dias (abono pecuniário)
            </label>
          </div>
        </div>

        {/* Results */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 mb-6">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Resultado</h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
              <span className="text-gray-600 dark:text-gray-400">Férias ({resultado.diasGozados} dias)</span>
              <span className="font-medium text-gray-900 dark:text-white">{fmt(resultado.valorFerias)}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
              <span className="text-gray-600 dark:text-gray-400">1/3 constitucional</span>
              <span className="font-medium text-gray-900 dark:text-white">{fmt(resultado.tercoFerias)}</span>
            </div>
            {abonoPecuniario && (
              <>
                <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
                  <span className="text-green-600 dark:text-green-400">Abono pecuniário (10 dias)</span>
                  <span className="text-green-600 dark:text-green-400">{fmt(resultado.valorAbono)}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
                  <span className="text-green-600 dark:text-green-400">1/3 do abono pecuniário</span>
                  <span className="text-green-600 dark:text-green-400">{fmt(resultado.tercoAbono)}</span>
                </div>
              </>
            )}
            <div className="flex justify-between py-2 border-b border-gray-200 dark:border-gray-700 font-medium">
              <span className="text-gray-900 dark:text-white">Total bruto</span>
              <span className="text-gray-900 dark:text-white">{fmt(resultado.totalBruto)}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
              <span className="text-red-500">(-) INSS</span>
              <span className="text-red-500">{fmt(resultado.inss)}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
              <span className="text-red-500">(-) IRRF</span>
              <span className="text-red-500">{fmt(resultado.irrf)}</span>
            </div>
            <div className="flex justify-between py-3 bg-indigo-50 dark:bg-indigo-950 rounded-xl px-4 mt-2">
              <span className="font-bold text-indigo-700 dark:text-indigo-300 text-base">Valor líquido das férias</span>
              <span className="font-bold text-indigo-700 dark:text-indigo-300 text-base">{fmt(resultado.totalLiquido)}</span>
            </div>
          </div>
        </div>

        {/* SEO Content */}
        <div className="prose prose-gray dark:prose-invert max-w-none mt-10">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Como calcular o valor das férias CLT?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            O direito a férias remuneradas é garantido pela Constituição Federal (art. 7º, inciso XVII)
            e regulamentado pela CLT. Todo trabalhador com carteira assinada adquire o direito a 30 dias
            de férias remuneradas após completar 12 meses de trabalho na mesma empresa — período chamado
            de &quot;período aquisitivo&quot;. Além do salário proporcional aos dias de descanso, o
            trabalhador recebe um adicional obrigatório de 1/3 sobre o valor das férias, conhecido como
            &quot;terço constitucional&quot;.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            O valor das férias é calculado com base no salário bruto do trabalhador. Para férias de 30
            dias, o valor base é o próprio salário mensal. Para períodos menores (no caso de fracionamento),
            calcula-se proporcionalmente: salário dividido por 30 e multiplicado pelo número de dias de
            gozo. Sobre esse valor, aplica-se o acréscimo de 1/3 constitucional. Em seguida, incidem os
            descontos de INSS e IRRF sobre o total (férias + 1/3), resultando no valor líquido que o
            trabalhador efetivamente recebe.
          </p>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6">Períodos aquisitivo e concessivo</h3>
          <p className="text-gray-600 dark:text-gray-400">
            O período aquisitivo são os 12 meses de trabalho necessários para adquirir o direito às
            férias. Após completar esse período, inicia-se o período concessivo: os 12 meses seguintes
            dentro dos quais o empregador deve conceder as férias. Se o empregador não conceder as
            férias dentro do período concessivo, deverá pagá-las em dobro (art. 137 da CLT), incluindo
            o terço constitucional — uma penalidade significativa que visa garantir o descanso do trabalhador.
          </p>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6">O que é o abono pecuniário?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            O abono pecuniário, popularmente conhecido como &quot;vender férias&quot;, é o direito do
            trabalhador de converter até 1/3 das férias (10 dias) em dinheiro (art. 143 da CLT). É uma
            decisão exclusiva do empregado — o empregador não pode obrigar ou impedir. O pedido deve ser
            feito por escrito até 15 dias antes do término do período aquisitivo. A grande vantagem é que
            o valor do abono pecuniário e seu respectivo 1/3 são isentos de INSS e IRRF, tornando esta
            opção financeiramente atraente especialmente para quem está em faixas de tributação mais altas.
          </p>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6">Fracionamento das férias</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Desde a reforma trabalhista de 2017 (Lei nº 13.467), as férias podem ser fracionadas em até
            3 períodos, mediante concordância do empregado, desde que um dos períodos tenha no mínimo
            14 dias corridos e os demais tenham no mínimo 5 dias corridos cada. Menores de 18 anos e
            maiores de 50 anos também podem fracionar as férias (antes da reforma, não podiam). O
            fracionamento não altera o valor total — apenas divide o pagamento e o descanso em períodos
            menores.
          </p>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6">Descontos nas férias</h3>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-2">
            <li><strong>INSS:</strong> Incide sobre o valor das férias + 1/3 constitucional, seguindo a tabela progressiva. O abono pecuniário é isento.</li>
            <li><strong>IRRF:</strong> Incide sobre a base de cálculo (férias + 1/3 - INSS - dedução por dependentes). O abono pecuniário e seu 1/3 são isentos.</li>
            <li><strong>Outros descontos:</strong> Contribuição sindical, se autorizada, e outros descontos previstos em convenção coletiva podem incidir.</li>
          </ul>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6">Exemplo prático</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Um trabalhador com salário de R$ 5.000 que tira 30 dias de férias sem vender dias receberá:
            R$ 5.000 (férias) + R$ 1.666,67 (1/3) = R$ 6.666,67 bruto. Sobre esse valor incidem INSS
            (aproximadamente R$ 675) e IRRF (variável conforme dependentes), resultando em um valor
            líquido de aproximadamente R$ 5.600 a R$ 5.800. Se optar por vender 10 dias, receberá
            adicionalmente R$ 1.666,67 (abono) + R$ 555,56 (1/3 do abono) = R$ 2.222,23 isentos de
            impostos, mas terá apenas 20 dias de descanso.
          </p>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6">Pagamento antecipado</h3>
          <p className="text-gray-600 dark:text-gray-400">
            A CLT determina que o pagamento das férias deve ser feito até 2 dias antes do início do
            período de descanso (art. 145). O descumprimento desse prazo obriga o empregador a pagar
            as férias em dobro, conforme entendimento consolidado pela jurisprudência trabalhista. Isso
            inclui o terço constitucional e o abono pecuniário, quando aplicável.
          </p>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-8">
            Perguntas Frequentes
          </h3>

          <div className="space-y-4 mt-4">
            <details className="group bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4">
              <summary className="font-semibold text-gray-900 dark:text-white cursor-pointer">
                Quando tenho direito a férias?
              </summary>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                Após completar 12 meses de trabalho (período aquisitivo) na mesma empresa, você
                adquire o direito a 30 dias de férias. O empregador tem os 12 meses seguintes
                (período concessivo) para conceder as férias. Faltas injustificadas podem reduzir
                os dias de férias: até 5 faltas = 30 dias; 6 a 14 faltas = 24 dias; 15 a 23 faltas
                = 18 dias; 24 a 32 faltas = 12 dias.
              </p>
            </details>

            <details className="group bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4">
              <summary className="font-semibold text-gray-900 dark:text-white cursor-pointer">
                Posso dividir as férias em períodos?
              </summary>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                Sim. Desde a reforma trabalhista de 2017, as férias podem ser divididas em até 3
                períodos, com concordância do empregado. Um dos períodos deve ter no mínimo 14 dias
                corridos, e os demais devem ter no mínimo 5 dias corridos cada. Não é permitido
                iniciar férias nos 2 dias que antecedem feriados ou dias de repouso semanal remunerado.
              </p>
            </details>

            <details className="group bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4">
              <summary className="font-semibold text-gray-900 dark:text-white cursor-pointer">
                Vale a pena vender 10 dias de férias?
              </summary>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                Financeiramente, pode valer a pena, pois o valor do abono pecuniário e seu 1/3 são
                isentos de INSS e IRRF. Para quem está em faixas mais altas de tributação, a economia
                com impostos pode ser significativa. Porém, é preciso ponderar o valor do descanso
                para a saúde física e mental. A decisão é pessoal e depende das suas necessidades
                financeiras e de descanso.
              </p>
            </details>

            <details className="group bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4">
              <summary className="font-semibold text-gray-900 dark:text-white cursor-pointer">
                O que são férias vencidas em dobro?
              </summary>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                Se o empregador não conceder as férias dentro do período concessivo (12 meses após
                o período aquisitivo), deverá pagar as férias em dobro, ou seja, o valor das férias
                + 1/3 multiplicado por dois. Essa regra existe para penalizar o empregador e
                incentivar a concessão das férias dentro do prazo legal.
              </p>
            </details>

            <details className="group bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4">
              <summary className="font-semibold text-gray-900 dark:text-white cursor-pointer">
                Férias coletivas contam como férias normais?
              </summary>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                Sim. As férias coletivas são descontadas do período de férias individuais do
                trabalhador. Podem ser concedidas em até 2 períodos anuais, com no mínimo 10 dias
                cada. O empregador deve comunicar o Ministério do Trabalho e o sindicato da
                categoria com antecedência mínima de 15 dias.
              </p>
            </details>
          </div>

          <p className="text-xs text-gray-400 dark:text-gray-600 mt-8">
            <strong>Aviso:</strong> Esta calculadora tem fins informativos e educacionais. Os valores são
            estimativas que podem variar conforme convenções coletivas e situações específicas. Consulte
            seu departamento de RH ou um contador para valores exatos.
          </p>
        </div>
      </div>
    </>
  );
}

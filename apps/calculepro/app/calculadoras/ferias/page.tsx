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
            Como calcular o valor das férias?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Todo trabalhador CLT tem direito a 30 dias de férias remuneradas após 12 meses de trabalho.
            Além do salário normal, o trabalhador recebe um adicional de 1/3 constitucional sobre o valor das férias.
          </p>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6">O que é o abono pecuniário?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            O abono pecuniário é o direito de vender até 1/3 das férias (10 dias) ao empregador.
            O valor do abono pecuniário e seu 1/3 são isentos de INSS e IRRF, tornando esta opção
            financeiramente vantajosa em muitos casos.
          </p>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6">Descontos nas férias</h3>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li>INSS incide sobre o valor das férias + 1/3 (exceto abono pecuniário)</li>
            <li>IRRF incide sobre a base de cálculo (férias + 1/3 - INSS - dedução por dependentes)</li>
            <li>O abono pecuniário e seu terço são isentos de impostos</li>
          </ul>

          <p className="text-xs text-gray-400 dark:text-gray-600 mt-8">
            <strong>Aviso:</strong> Esta calculadora tem fins informativos.
            Consulte seu RH ou contador para valores exatos.
          </p>
        </div>
      </div>
    </>
  );
}

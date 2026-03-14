'use client';

import { useState, useMemo } from 'react';
import { calcINSS, calcIRRF, IR_DEDUCAO_DEPENDENTE, INSS_BRACKETS, IR_BRACKETS, TAX_VERSION, MoneyInput } from '@hustles/ui';

const fmt = (v: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v);

const pct = (v: number) => `${(v * 100).toFixed(1)}%`;

export default function SalarioLiquidoPage() {
  const [salarioBruto, setSalarioBruto] = useState(5000);
  const [dependentes, setDependentes] = useState(0);
  const [outrosDescontos, setOutrosDescontos] = useState(0);

  const resultado = useMemo(() => {
    const inss = calcINSS(salarioBruto);
    const baseIR = salarioBruto - inss - IR_DEDUCAO_DEPENDENTE * dependentes - outrosDescontos;
    const irrf = calcIRRF(Math.max(0, baseIR));
    const totalDescontos = inss + irrf + outrosDescontos;
    const liquido = salarioBruto - totalDescontos;
    const percentualDescontos = salarioBruto > 0 ? totalDescontos / salarioBruto : 0;

    return { inss, irrf, baseIR: Math.max(0, baseIR), totalDescontos, liquido, percentualDescontos };
  }, [salarioBruto, dependentes, outrosDescontos]);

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
            name: 'Calculadora de Salário Líquido - CalculePro',
            url: 'https://calculepro.com.br/calculadoras/salario-liquido',
            description: 'Calcule seu salário líquido com descontos de INSS e IRRF atualizados.',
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
                name: 'Como calcular o salário líquido?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'O salário líquido é calculado subtraindo os descontos obrigatórios do salário bruto. Primeiro aplica-se a tabela progressiva do INSS, depois calcula-se o IRRF sobre a base (bruto menos INSS e deduções por dependentes). Salário líquido = bruto - INSS - IRRF - outros descontos.',
                },
              },
              {
                '@type': 'Question',
                name: 'O que é desconto de INSS no salário?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'O INSS (Instituto Nacional do Seguro Social) é um desconto obrigatório que financia a previdência social. A alíquota varia de 7,5% a 14% e é aplicada de forma progressiva sobre faixas salariais, semelhante ao imposto de renda.',
                },
              },
              {
                '@type': 'Question',
                name: 'Qual a diferença entre salário bruto e líquido?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'O salário bruto é o valor total acordado no contrato de trabalho, sem nenhum desconto. O salário líquido é o valor que efetivamente cai na conta do trabalhador, após os descontos de INSS, IRRF e outros descontos como vale-transporte ou plano de saúde.',
                },
              },
              {
                '@type': 'Question',
                name: 'Quem tem direito à isenção do Imposto de Renda?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Ficam isentos do IRRF os trabalhadores cuja base de cálculo (salário bruto menos INSS e deduções por dependentes) fique dentro da faixa de isenção da tabela do Imposto de Renda. O governo atualiza essa faixa periodicamente, sendo importante consultar a tabela vigente.',
                },
              },
            ],
          }),
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Calculadora de Salário Líquido
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Calcule seu salário líquido com descontos de INSS e IRRF. Tabelas atualizadas para {TAX_VERSION}.
          </p>
        </div>

        {/* Inputs */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 mb-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Salário bruto mensal
              </label>
              <MoneyInput
                value={salarioBruto}
                onChange={setSalarioBruto}
                locale="pt-BR"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Dependentes
              </label>
              <input
                type="number"
                min={0}
                max={10}
                value={dependentes}
                onChange={(e) => setDependentes(Number(e.target.value))}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Outros descontos
              </label>
              <MoneyInput
                value={outrosDescontos}
                onChange={setOutrosDescontos}
                locale="pt-BR"
                className={inputClass}
              />
            </div>
          </div>
        </div>

        {/* Result */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 mb-6">
          <div className="space-y-2 text-sm">
            <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
              <span className="text-gray-600 dark:text-gray-400">Salário bruto</span>
              <span className="font-medium text-gray-900 dark:text-white">{fmt(salarioBruto)}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
              <span className="text-red-500">(-) INSS</span>
              <span className="text-red-500">{fmt(resultado.inss)}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
              <span className="text-gray-400 text-xs pl-4">Base de cálculo IR</span>
              <span className="text-gray-400 text-xs">{fmt(resultado.baseIR)}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
              <span className="text-red-500">(-) IRRF</span>
              <span className="text-red-500">{fmt(resultado.irrf)}</span>
            </div>
            {outrosDescontos > 0 && (
              <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
                <span className="text-red-500">(-) Outros descontos</span>
                <span className="text-red-500">{fmt(outrosDescontos)}</span>
              </div>
            )}
            <div className="flex justify-between py-2 border-b border-gray-200 dark:border-gray-700">
              <span className="text-gray-600 dark:text-gray-400">Total de descontos ({pct(resultado.percentualDescontos)})</span>
              <span className="font-medium text-red-500">{fmt(resultado.totalDescontos)}</span>
            </div>
            <div className="flex justify-between py-3 bg-indigo-50 dark:bg-indigo-950 rounded-xl px-4 mt-2">
              <span className="font-bold text-indigo-700 dark:text-indigo-300 text-base">Salário líquido</span>
              <span className="font-bold text-indigo-700 dark:text-indigo-300 text-base">{fmt(resultado.liquido)}</span>
            </div>
          </div>
        </div>

        {/* INSS Table */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 mb-6">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
            Tabela INSS {TAX_VERSION}
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-gray-700">
                  <th className="py-2 pr-4">Faixa salarial</th>
                  <th className="py-2">Alíquota</th>
                </tr>
              </thead>
              <tbody>
                {INSS_BRACKETS.map((b, i) => (
                  <tr key={i} className="border-b border-gray-100 dark:border-gray-800">
                    <td className="py-2 pr-4 text-gray-700 dark:text-gray-300">
                      {i === 0 ? 'Até' : `De ${fmt(INSS_BRACKETS[i - 1].max + 0.01)} até`} {fmt(b.max)}
                    </td>
                    <td className="py-2 text-gray-700 dark:text-gray-300">{(b.rate * 100).toFixed(1)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* IR Table */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 mb-6">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
            Tabela IRRF {TAX_VERSION}
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-gray-700">
                  <th className="py-2 pr-4">Base de cálculo</th>
                  <th className="py-2 pr-4">Alíquota</th>
                  <th className="py-2">Dedução</th>
                </tr>
              </thead>
              <tbody>
                {IR_BRACKETS.map((b, i) => (
                  <tr key={i} className="border-b border-gray-100 dark:border-gray-800">
                    <td className="py-2 pr-4 text-gray-700 dark:text-gray-300">
                      {b.max === Infinity
                        ? `Acima de ${fmt(IR_BRACKETS[i - 1].max)}`
                        : i === 0
                        ? `Até ${fmt(b.max)}`
                        : `De ${fmt(IR_BRACKETS[i - 1].max + 0.01)} até ${fmt(b.max)}`}
                    </td>
                    <td className="py-2 pr-4 text-gray-700 dark:text-gray-300">
                      {b.rate === 0 ? 'Isento' : `${(b.rate * 100).toFixed(1)}%`}
                    </td>
                    <td className="py-2 text-gray-700 dark:text-gray-300">{fmt(b.deduction)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* SEO Content */}
        <div className="prose prose-gray dark:prose-invert max-w-none mt-10">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Como calcular o salário líquido?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            O salário líquido é o valor que você recebe após os descontos obrigatórios de INSS
            (Instituto Nacional do Seguro Social) e IRRF (Imposto de Renda Retido na Fonte).
            O cálculo segue as tabelas progressivas atualizadas para {TAX_VERSION}.
          </p>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6">
            Passo a passo do cálculo
          </h3>
          <ol className="text-gray-600 dark:text-gray-400 list-decimal pl-5 space-y-1">
            <li>Aplique a tabela progressiva do INSS sobre o salário bruto (alíquotas de 7,5% a 14%)</li>
            <li>Subtraia o INSS do salário bruto para obter a base de cálculo do IR</li>
            <li>Deduza R$ {IR_DEDUCAO_DEPENDENTE.toFixed(2).replace('.', ',')} por dependente da base do IR</li>
            <li>Aplique a tabela progressiva do IRRF sobre a base de cálculo</li>
            <li>Salário líquido = Bruto - INSS - IRRF - Outros descontos</li>
          </ol>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6">
            O que mudou em {TAX_VERSION}?
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            As tabelas do INSS e IRRF são atualizadas anualmente pelo governo federal.
            Fique atento às mudanças nas faixas de isenção e nas alíquotas progressivas
            que podem impactar diretamente o valor do seu salário líquido.
          </p>

          <p className="text-xs text-gray-400 dark:text-gray-600 mt-8">
            <strong>Aviso:</strong> Esta calculadora tem fins informativos. Para cálculos oficiais,
            consulte um contador ou o portal do eSocial.
          </p>
        </div>
      </div>
    </>
  );
}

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
            O salário líquido é o valor que efetivamente cai na conta do trabalhador após todos os
            descontos obrigatórios. A diferença entre o salário bruto (registrado na carteira de trabalho)
            e o líquido pode surpreender muita gente: dependendo da faixa salarial, os descontos podem
            representar de 8% a mais de 27% do salário bruto. Entender como esse cálculo funciona é
            essencial para planejar seu orçamento mensal e negociar melhor o seu salário.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            Os dois principais descontos são o INSS (Instituto Nacional do Seguro Social) e o IRRF
            (Imposto de Renda Retido na Fonte). Ambos utilizam tabelas progressivas, ou seja, as
            alíquotas aumentam conforme o valor do salário. Isso significa que quem ganha mais paga
            proporcionalmente mais impostos. Além desses, podem existir outros descontos como
            vale-transporte (até 6% do salário bruto), plano de saúde, contribuição sindical e
            previdência complementar.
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
            Como funciona o INSS progressivo?
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Desde 2020, o desconto do INSS é calculado de forma progressiva, semelhante ao Imposto de
            Renda. Isso significa que cada faixa salarial tem uma alíquota diferente, e o desconto é
            calculado faixa por faixa. Por exemplo, um trabalhador que ganha R$ 5.000,00 não paga 14%
            sobre o total — paga 7,5% sobre a primeira faixa, 9% sobre a segunda, 12% sobre a terceira
            e 14% apenas sobre o valor que excede o limite da terceira faixa. Esse método garante que
            o desconto seja mais justo e proporcional à renda.
          </p>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6">
            O que é a base de cálculo do IRRF?
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            A base de cálculo do Imposto de Renda Retido na Fonte é o salário bruto menos o desconto
            do INSS e menos as deduções legais, como o valor por dependente (R$ {IR_DEDUCAO_DEPENDENTE.toFixed(2).replace('.', ',')} por
            dependente) e pensão alimentícia. Se a base de cálculo ficar dentro da faixa de isenção,
            o trabalhador não pagará IRRF. Quanto mais dependentes, menor a base de cálculo e,
            consequentemente, menor o imposto a pagar.
          </p>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6">
            Exemplo prático
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Considere um trabalhador com salário bruto de R$ 5.000,00, sem dependentes e sem outros
            descontos. Primeiro, calcula-se o INSS progressivo sobre cada faixa, resultando em
            aproximadamente R$ 522,00 de INSS. A base de cálculo do IR será R$ 5.000 - R$ 522 =
            R$ 4.478. Aplicando a tabela do IRRF, o imposto será de aproximadamente R$ 207. O salário
            líquido será: R$ 5.000 - R$ 522 - R$ 207 = R$ 4.271, ou seja, cerca de 14,6% de descontos.
          </p>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6">
            Dicas e considerações importantes
          </h3>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li>O 13º salário tem tabelas de INSS e IRRF separadas — não é acumulado com o salário mensal para fins de desconto</li>
            <li>Horas extras, comissões e gratificações integram o salário bruto para fins de INSS e IRRF</li>
            <li>O desconto de vale-transporte é de até 6% do salário bruto, mas o benefício pode ser maior que esse valor</li>
            <li>Planos de previdência complementar (PGBL) podem ser deduzidos da base de cálculo do IR</li>
            <li>Convenções coletivas podem prever descontos adicionais, como contribuição assistencial</li>
          </ul>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6">
            O que mudou em {TAX_VERSION}?
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            As tabelas do INSS e IRRF são atualizadas anualmente pelo governo federal. A faixa de
            isenção do Imposto de Renda é um dos pontos mais observados, pois define o limite a
            partir do qual o trabalhador começa a pagar IR. Fique atento às mudanças nas faixas
            e alíquotas que podem impactar diretamente o valor do seu salário líquido.
          </p>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-8">
            Perguntas Frequentes
          </h3>

          <div className="space-y-4 mt-4">
            <details className="group bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4">
              <summary className="font-semibold text-gray-900 dark:text-white cursor-pointer">
                Qual a diferença entre salário bruto e líquido?
              </summary>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                O salário bruto é o valor total acordado no contrato de trabalho, sem nenhum desconto.
                É o valor que aparece na carteira de trabalho e no holerite como &quot;salário base&quot;.
                O salário líquido é o valor que efetivamente cai na conta do trabalhador, após os
                descontos obrigatórios de INSS, IRRF e outros descontos como vale-transporte, plano
                de saúde ou contribuição sindical.
              </p>
            </details>

            <details className="group bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4">
              <summary className="font-semibold text-gray-900 dark:text-white cursor-pointer">
                Quem tem direito à isenção do Imposto de Renda?
              </summary>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                Ficam isentos do IRRF os trabalhadores cuja base de cálculo (salário bruto menos
                INSS e deduções por dependentes) fique dentro da faixa de isenção da tabela do
                Imposto de Renda. Portadores de doenças graves listadas na legislação e pessoas com
                mais de 65 anos que recebam aposentadoria também possuem isenções adicionais.
              </p>
            </details>

            <details className="group bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4">
              <summary className="font-semibold text-gray-900 dark:text-white cursor-pointer">
                O INSS é calculado sobre o salário bruto total?
              </summary>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                Sim, o INSS incide sobre o salário bruto total, incluindo horas extras, comissões e
                gratificações habituais. Porém, existe um teto máximo de contribuição: acima desse
                valor, o INSS não aumenta mais. O cálculo é progressivo, com alíquotas de 7,5% a 14%
                aplicadas sobre cada faixa salarial.
              </p>
            </details>

            <details className="group bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4">
              <summary className="font-semibold text-gray-900 dark:text-white cursor-pointer">
                Dependentes reduzem o desconto de Imposto de Renda?
              </summary>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                Sim. Cada dependente (filhos, cônjuge ou companheiro, pais que dependem financeiramente)
                permite deduzir R$ {IR_DEDUCAO_DEPENDENTE.toFixed(2).replace('.', ',')} da base de cálculo do IRRF. Isso pode reduzir a
                alíquota efetiva ou até mesmo tornar o trabalhador isento do imposto, dependendo da
                faixa salarial.
              </p>
            </details>

            <details className="group bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4">
              <summary className="font-semibold text-gray-900 dark:text-white cursor-pointer">
                O que são &quot;outros descontos&quot; no salário?
              </summary>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                Além do INSS e IRRF, o empregador pode descontar do salário: vale-transporte (até 6%
                do bruto), plano de saúde e odontológico (parte do empregado), contribuição sindical,
                previdência complementar, empréstimo consignado e adiantamento salarial. Todos os
                descontos devem estar previstos em lei, acordo coletivo ou com autorização do trabalhador.
              </p>
            </details>
          </div>

          <p className="text-xs text-gray-400 dark:text-gray-600 mt-8">
            <strong>Aviso:</strong> Esta calculadora tem fins informativos e educacionais. Os resultados
            são estimativas baseadas nas tabelas vigentes. Para cálculos oficiais, consulte um contador
            registrado ou o portal do eSocial. Os valores podem variar conforme convenções coletivas e
            situações específicas.
          </p>
        </div>
      </div>
    </>
  );
}

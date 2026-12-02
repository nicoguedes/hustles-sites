'use client';

import { useState, useMemo } from 'react';
import { MoneyInput } from '@hustles/ui';
import {
  calcINSS,
  calcIRRF,
  fmtBRL as fmt,
  INSS_BRACKETS,
  INSS_TETO,
  IR_BRACKETS,
  IR_DEDUCAO_DEPENDENTE,
  IR_DESCONTO_SIMPLIFICADO,
  IR_REDUCAO,
  SALARIO_MINIMO,
  TAX_YEAR,
} from '@/app/data/tributos';

const pct = (v: number) => `${(v * 100).toFixed(1).replace('.', ',')}%`;
const brl = (v: number) => fmt(v).replace(/\u00a0/g, ' ');

function calcular(salarioBruto: number, dependentes: number, pensao: number, outrosDescontos: number) {
  const bruto = Number.isFinite(salarioBruto) && salarioBruto > 0 ? salarioBruto : 0;
  const inss = calcINSS(bruto);
  const ir = calcIRRF({ rendimentos: bruto, inss, dependentes, pensao });
  const totalDescontos = inss + ir.irrf + pensao + outrosDescontos;
  const liquido = bruto - totalDescontos;
  const percentualDescontos = bruto > 0 ? totalDescontos / bruto : 0;
  return { bruto, inss, ir, totalDescontos, liquido, percentualDescontos };
}

// Exemplos do texto calculados com as mesmas funções (sempre coerentes com as tabelas vigentes)
const ex5000 = calcular(5000, 0, 0, 0);
const ex7000 = calcular(7000, 0, 0, 0);
const inssMaximo = calcINSS(INSS_TETO);

export default function SalarioLiquidoPage() {
  const [salarioBruto, setSalarioBruto] = useState(5000);
  const [dependentes, setDependentes] = useState(0);
  const [pensao, setPensao] = useState(0);
  const [outrosDescontos, setOutrosDescontos] = useState(0);

  const resultado = useMemo(
    () => calcular(salarioBruto, Math.max(0, dependentes || 0), Math.max(0, pensao || 0), Math.max(0, outrosDescontos || 0)),
    [salarioBruto, dependentes, pensao, outrosDescontos],
  );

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
                  text: 'O salário líquido é o salário bruto menos os descontos. Primeiro aplica-se a tabela progressiva do INSS; depois calcula-se o IRRF sobre a base (bruto menos INSS, dependentes e pensão alimentícia, ou menos o desconto simplificado, o que for mais vantajoso) e abate-se a redução da Lei 15.270/2025. Salário líquido = bruto − INSS − IRRF − outros descontos.',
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
                  text: `Desde janeiro de 2026, com a Lei 15.270/2025, quem recebe até ${brl(IR_REDUCAO.limiteIsencao)} de rendimentos tributáveis por mês (de uma mesma fonte pagadora) tem o IRRF zerado por um redutor de até ${brl(IR_REDUCAO.reducaoMaxima)}. Entre ${brl(IR_REDUCAO.limiteIsencao + 0.01)} e ${brl(IR_REDUCAO.limiteReducao)} o imposto é reduzido de forma decrescente; acima disso vale a tabela progressiva normal. Portadores de doenças graves previstas em lei também são isentos.`,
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
            Calcule seu salário líquido com descontos de INSS e IRRF. Tabelas oficiais de {TAX_YEAR}, já com a isenção do IR até R$ 5.000 (Lei 15.270/2025).
          </p>
        </div>

        {/* Inputs */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 mb-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                onChange={(e) => setDependentes(Math.max(0, Math.floor(Number(e.target.value) || 0)))}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Pensão alimentícia (judicial)
              </label>
              <MoneyInput
                value={pensao}
                onChange={setPensao}
                locale="pt-BR"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Outros descontos (VT, plano de saúde etc.)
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
              <span className="font-medium text-gray-900 dark:text-white">{fmt(resultado.bruto)}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
              <span className="text-red-500">(-) INSS</span>
              <span className="text-red-500">{fmt(resultado.inss)}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
              <span className="text-gray-400 text-xs pl-4">
                Dedução do IR ({resultado.ir.usouSimplificado ? 'desconto simplificado' : 'deduções legais'})
              </span>
              <span className="text-gray-400 text-xs">{fmt(resultado.ir.deducaoUsada)}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
              <span className="text-gray-400 text-xs pl-4">Base de cálculo IR</span>
              <span className="text-gray-400 text-xs">{fmt(resultado.ir.baseCalculo)}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
              <span className="text-gray-400 text-xs pl-4">IR pela tabela progressiva</span>
              <span className="text-gray-400 text-xs">{fmt(resultado.ir.impostoTabela)}</span>
            </div>
            {resultado.ir.reducao > 0 && (
              <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
                <span className="text-green-600 dark:text-green-400 text-xs pl-4">Redução Lei 15.270/2025</span>
                <span className="text-green-600 dark:text-green-400 text-xs">− {fmt(resultado.ir.reducao)}</span>
              </div>
            )}
            <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
              <span className="text-red-500">(-) IRRF</span>
              <span className="text-red-500">{fmt(resultado.ir.irrf)}</span>
            </div>
            {pensao > 0 && (
              <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
                <span className="text-red-500">(-) Pensão alimentícia</span>
                <span className="text-red-500">{fmt(pensao)}</span>
              </div>
            )}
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
            Tabela INSS {TAX_YEAR}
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
                    <td className="py-2 text-gray-700 dark:text-gray-300">{(b.rate * 100).toFixed(1).replace('.', ',')}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
            Teto de contribuição: {fmt(INSS_TETO)} (desconto máximo de {fmt(inssMaximo)}). Salário mínimo {TAX_YEAR}: {fmt(SALARIO_MINIMO)}.
            Fonte: Portaria Interministerial MPS/MF nº 13/2026.
          </p>
        </div>

        {/* IR Table */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 mb-6">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
            Tabela IRRF {TAX_YEAR}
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
                      {b.rate === 0 ? 'Isento' : `${(b.rate * 100).toFixed(1).replace('.', ',')}%`}
                    </td>
                    <td className="py-2 text-gray-700 dark:text-gray-300">{fmt(b.deduction)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
            Dedução por dependente: {fmt(IR_DEDUCAO_DEPENDENTE)}. Desconto simplificado mensal: {fmt(IR_DESCONTO_SIMPLIFICADO)}.
            Redução da Lei 15.270/2025: até {fmt(IR_REDUCAO.reducaoMaxima)} (imposto zerado) para rendimentos de até {fmt(IR_REDUCAO.limiteIsencao)};
            de {fmt(IR_REDUCAO.limiteIsencao + 0.01)} a {fmt(IR_REDUCAO.limiteReducao)}, redução de R$ 978,62 − 0,133145 × rendimentos. Fonte: Receita Federal.
          </p>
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
            <li>Aplique a tabela progressiva do INSS sobre o salário bruto (alíquotas de 7,5% a 14%, faixa por faixa, até o teto de {brl(INSS_TETO)})</li>
            <li>Some as deduções legais do IR: INSS + {brl(IR_DEDUCAO_DEPENDENTE)} por dependente + pensão alimentícia judicial</li>
            <li>Compare com o desconto simplificado de {brl(IR_DESCONTO_SIMPLIFICADO)} e use o que for maior (mais vantajoso)</li>
            <li>Subtraia essa dedução do salário bruto para obter a base de cálculo e aplique a tabela progressiva do IRRF</li>
            <li>Abata a redução da Lei 15.270/2025: imposto zerado até {brl(IR_REDUCAO.limiteIsencao)} de rendimentos e redução decrescente até {brl(IR_REDUCAO.limiteReducao)}</li>
            <li>Salário líquido = Bruto − INSS − IRRF − pensão − outros descontos</li>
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
            do INSS e menos as deduções legais, como o valor por dependente ({brl(IR_DEDUCAO_DEPENDENTE)} por
            dependente) e pensão alimentícia. Se a base de cálculo ficar dentro da faixa de isenção,
            o trabalhador não pagará IRRF. Quanto mais dependentes, menor a base de cálculo e,
            consequentemente, menor o imposto a pagar.
          </p>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6">
            Exemplo prático
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Considere um trabalhador com salário bruto de R$ 5.000,00, sem dependentes. O INSS progressivo
            soma {brl(ex5000.inss)}. Como esse valor é menor que o desconto simplificado, a base do IR é
            R$ 5.000,00 − {brl(IR_DESCONTO_SIMPLIFICADO)} = {brl(ex5000.ir.baseCalculo)}, o que gera
            {brl(ex5000.ir.impostoTabela)} pela tabela. Como os rendimentos não passam de R$ 5.000,00, a redução
            da Lei 15.270/2025 zera o imposto: IRRF de {brl(ex5000.ir.irrf)} e salário líquido de {brl(ex5000.liquido)}.
            Já com salário de R$ 7.000,00, o INSS é {brl(ex7000.inss)}, a base fica em {brl(ex7000.ir.baseCalculo)},
            o imposto pela tabela é {brl(ex7000.ir.impostoTabela)} e a redução é de apenas {brl(ex7000.ir.reducao)}
            (R$ 978,62 − 0,133145 × R$ 7.000), resultando em IRRF de {brl(ex7000.ir.irrf)} e líquido de {brl(ex7000.liquido)}.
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
            O que mudou em {TAX_YEAR}?
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            {TAX_YEAR} trouxe a maior mudança no IR do trabalhador em décadas. A Lei 15.270/2025 criou um redutor
            mensal que, na prática, isenta quem ganha até {brl(IR_REDUCAO.limiteIsencao)} por mês e reduz o imposto
            de quem ganha até {brl(IR_REDUCAO.limiteReducao)}. A tabela progressiva em si não mudou (isenção da tabela
            até {brl(IR_BRACKETS[0].max)} e alíquota máxima de 27,5%): o desconto é aplicado depois do cálculo normal.
            A regra vale também para o 13º salário e para as férias, que são tributados em separado.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            No INSS, a Portaria Interministerial MPS/MF nº 13/2026 reajustou as faixas pela inflação: a primeira
            faixa acompanha o novo salário mínimo de {brl(SALARIO_MINIMO)} e o teto subiu para {brl(INSS_TETO)},
            com desconto máximo de {brl(inssMaximo)} para empregados. Quem ganha acima do teto paga sempre esse valor fixo.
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
                Desde janeiro de 2026, com a Lei 15.270/2025, quem recebe até {brl(IR_REDUCAO.limiteIsencao)} de
                rendimentos tributáveis por mês (de uma mesma fonte pagadora) tem o IRRF zerado por um redutor
                de até {brl(IR_REDUCAO.reducaoMaxima)}. Entre {brl(IR_REDUCAO.limiteIsencao + 0.01)} e {brl(IR_REDUCAO.limiteReducao)} o
                imposto é reduzido de forma decrescente; acima disso vale a tabela progressiva normal. Portadores
                de doenças graves listadas na legislação e aposentados com mais de 65 anos (parcela isenta) também
                possuem isenções específicas.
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
                permite deduzir {brl(IR_DEDUCAO_DEPENDENTE)} da base de cálculo do IRRF. Isso pode reduzir a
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

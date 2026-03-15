'use client';

import { useState } from 'react';

const fmtNum = (v: number) =>
  new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 4 }).format(v);

export default function PorcentagemPage() {
  // Quanto é X% de Y
  const [pct1X, setPct1X] = useState(10);
  const [pct1Y, setPct1Y] = useState(200);

  // X é quantos % de Y
  const [pct2X, setPct2X] = useState(50);
  const [pct2Y, setPct2Y] = useState(200);

  // Aumento/desconto
  const [pct3Valor, setPct3Valor] = useState(100);
  const [pct3Pct, setPct3Pct] = useState(15);

  // Diferença percentual
  const [pct4De, setPct4De] = useState(80);
  const [pct4Para, setPct4Para] = useState(100);

  const inputClass =
    'w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500';

  const resultClass =
    'text-xl font-bold text-indigo-600 dark:text-indigo-400';

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Calculadora de Porcentagem - CalculePro',
            url: 'https://calculepro.com.br/calculadoras/porcentagem',
            description: 'Calcule porcentagem de forma fácil e rápida.',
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
                name: 'Como calcular porcentagem de um valor?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Para calcular X% de um valor, multiplique o valor por X e divida por 100. Por exemplo, 15% de R$ 200 = 200 x 15 / 100 = R$ 30. Uma dica prática: mova a vírgula duas casas para a esquerda para encontrar 1% e depois multiplique.',
                },
              },
              {
                '@type': 'Question',
                name: 'Como calcular desconto de porcentagem?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Para calcular um desconto, multiplique o valor original por (1 - porcentagem/100). Por exemplo, um produto de R$ 150 com 20% de desconto: R$ 150 x 0,80 = R$ 120. Ou calcule o valor do desconto (R$ 150 x 0,20 = R$ 30) e subtraia do original.',
                },
              },
              {
                '@type': 'Question',
                name: 'Como calcular a diferença percentual entre dois valores?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'A diferença percentual é calculada pela fórmula: ((valor novo - valor antigo) / valor antigo) x 100. Por exemplo, se um produto subiu de R$ 80 para R$ 100: ((100 - 80) / 80) x 100 = 25% de aumento. Se o resultado for negativo, houve redução.',
                },
              },
            ],
          }),
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Calculadora de Porcentagem
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Calcule porcentagem de forma fácil e rápida. Quatro modos de cálculo disponíveis.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Quanto é X% de Y */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6">
            <h2 className="text-base font-bold text-gray-900 dark:text-white mb-4">
              Quanto é X% de Y?
            </h2>
            <div className="flex items-center gap-2 mb-4">
              <input
                type="number"
                value={pct1X}
                onChange={(e) => setPct1X(Number(e.target.value))}
                className={inputClass}
              />
              <span className="text-gray-500 dark:text-gray-400 font-medium shrink-0">% de</span>
              <input
                type="number"
                value={pct1Y}
                onChange={(e) => setPct1Y(Number(e.target.value))}
                className={inputClass}
              />
            </div>
            <div className="bg-indigo-50 dark:bg-indigo-950 rounded-xl p-4 text-center">
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Resultado</p>
              <p className={resultClass}>{fmtNum((pct1X / 100) * pct1Y)}</p>
            </div>
          </div>

          {/* X é quantos % de Y */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6">
            <h2 className="text-base font-bold text-gray-900 dark:text-white mb-4">
              X é quantos % de Y?
            </h2>
            <div className="flex items-center gap-2 mb-4">
              <input
                type="number"
                value={pct2X}
                onChange={(e) => setPct2X(Number(e.target.value))}
                className={inputClass}
              />
              <span className="text-gray-500 dark:text-gray-400 font-medium shrink-0">é _% de</span>
              <input
                type="number"
                value={pct2Y}
                onChange={(e) => setPct2Y(Number(e.target.value))}
                className={inputClass}
              />
            </div>
            <div className="bg-indigo-50 dark:bg-indigo-950 rounded-xl p-4 text-center">
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Resultado</p>
              <p className={resultClass}>
                {pct2Y !== 0 ? fmtNum((pct2X / pct2Y) * 100) : '—'}%
              </p>
            </div>
          </div>

          {/* Aumento / Desconto */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6">
            <h2 className="text-base font-bold text-gray-900 dark:text-white mb-4">
              Aumento e desconto
            </h2>
            <div className="flex items-center gap-2 mb-4">
              <input
                type="number"
                value={pct3Valor}
                onChange={(e) => setPct3Valor(Number(e.target.value))}
                className={inputClass}
              />
              <span className="text-gray-500 dark:text-gray-400 font-medium shrink-0">±</span>
              <input
                type="number"
                value={pct3Pct}
                onChange={(e) => setPct3Pct(Number(e.target.value))}
                className={inputClass}
              />
              <span className="text-gray-500 dark:text-gray-400 font-medium shrink-0">%</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-green-50 dark:bg-green-950 rounded-xl p-4 text-center">
                <p className="text-xs text-green-600 dark:text-green-400 mb-1">Com aumento</p>
                <p className="text-lg font-bold text-green-700 dark:text-green-300">
                  {fmtNum(pct3Valor * (1 + pct3Pct / 100))}
                </p>
              </div>
              <div className="bg-red-50 dark:bg-red-950 rounded-xl p-4 text-center">
                <p className="text-xs text-red-600 dark:text-red-400 mb-1">Com desconto</p>
                <p className="text-lg font-bold text-red-700 dark:text-red-300">
                  {fmtNum(pct3Valor * (1 - pct3Pct / 100))}
                </p>
              </div>
            </div>
          </div>

          {/* Diferença percentual */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6">
            <h2 className="text-base font-bold text-gray-900 dark:text-white mb-4">
              Diferença percentual
            </h2>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex-1">
                <label className="block text-xs text-gray-400 mb-1">De</label>
                <input
                  type="number"
                  value={pct4De}
                  onChange={(e) => setPct4De(Number(e.target.value))}
                  className={inputClass}
                />
              </div>
              <span className="text-gray-500 dark:text-gray-400 font-medium shrink-0 mt-5">→</span>
              <div className="flex-1">
                <label className="block text-xs text-gray-400 mb-1">Para</label>
                <input
                  type="number"
                  value={pct4Para}
                  onChange={(e) => setPct4Para(Number(e.target.value))}
                  className={inputClass}
                />
              </div>
            </div>
            <div className="bg-indigo-50 dark:bg-indigo-950 rounded-xl p-4 text-center">
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Variação</p>
              <p className={resultClass}>
                {pct4De !== 0
                  ? `${((pct4Para - pct4De) / pct4De) * 100 >= 0 ? '+' : ''}${fmtNum(((pct4Para - pct4De) / pct4De) * 100)}%`
                  : '—'}
              </p>
            </div>
          </div>
        </div>

        {/* SEO Content */}
        <div className="prose prose-gray dark:prose-invert max-w-none mt-10">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Como calcular porcentagem?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            A porcentagem (ou percentagem) é uma das operações matemáticas mais usadas no dia a dia.
            Ela expressa uma proporção em relação a 100 — o próprio nome vem do latim &quot;per centum&quot;,
            que significa &quot;por cento&quot;. Saber calcular porcentagem é essencial para entender
            descontos em compras, reajustes salariais, taxas de juros, rendimentos de investimentos,
            impostos e muito mais.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            O cálculo de porcentagem envolve três elementos: o valor base, a porcentagem e o resultado.
            Conhecendo dois desses elementos, é possível encontrar o terceiro. Nossa calculadora oferece
            quatro modos de cálculo que cobrem as situações mais comuns do dia a dia, desde calcular
            quanto é X% de um valor até encontrar a diferença percentual entre dois números.
          </p>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6">Fórmulas de porcentagem</h3>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-2">
            <li><strong>X% de Y:</strong> (X × Y) ÷ 100 — Use para calcular descontos, impostos, gorjetas e comissões</li>
            <li><strong>X é quantos % de Y:</strong> (X ÷ Y) × 100 — Use para descobrir que proporção um valor representa de outro</li>
            <li><strong>Aumento de X%:</strong> Valor × (1 + X ÷ 100) — Use para calcular reajustes salariais, aumento de preços e rendimentos</li>
            <li><strong>Desconto de X%:</strong> Valor × (1 - X ÷ 100) — Use para calcular promoções, descontos à vista e reduções</li>
            <li><strong>Diferença percentual:</strong> ((Novo - Antigo) ÷ Antigo) × 100 — Use para comparar variações de preço, salário ou investimentos</li>
          </ul>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6">Exemplos práticos do dia a dia</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Veja como a porcentagem está presente em diversas situações cotidianas:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-2">
            <li><strong>Desconto em compras:</strong> Um produto de R$ 250 com 30% de desconto: R$ 250 × 0,70 = R$ 175. Você economiza R$ 75.</li>
            <li><strong>Reajuste salarial:</strong> Salário de R$ 3.500 com reajuste de 6%: R$ 3.500 × 1,06 = R$ 3.710. Aumento de R$ 210.</li>
            <li><strong>Gorjeta no restaurante:</strong> 10% de gorjeta em uma conta de R$ 180: R$ 180 × 0,10 = R$ 18.</li>
            <li><strong>Rendimento de investimento:</strong> R$ 10.000 investidos com rendimento de 12% ao ano: R$ 10.000 × 1,12 = R$ 11.200 após um ano.</li>
            <li><strong>Imposto de Renda:</strong> Alíquota de 15% sobre R$ 2.000 de base tributável: R$ 2.000 × 0,15 = R$ 300 de imposto.</li>
          </ul>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6">Dica: o truque da inversão</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Uma propriedade interessante da porcentagem é que X% de Y é sempre igual a Y% de X.
            Por exemplo: 8% de 50 = 50% de 8 = 4. Isso pode simplificar cálculos mentais — se
            você precisa calcular 4% de 75, é muito mais fácil pensar em 75% de 4 = 3. Essa
            propriedade funciona porque a multiplicação é comutativa: (X × Y) ÷ 100 = (Y × X) ÷ 100.
          </p>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6">Porcentagem e juros compostos</h3>
          <p className="text-gray-600 dark:text-gray-400">
            É importante diferenciar porcentagem simples de juros compostos. Um aumento de 10% seguido
            de outro aumento de 10% não resulta em 20% de aumento total, mas sim em 21% (1,10 × 1,10 = 1,21).
            Da mesma forma, um desconto de 20% seguido de um aumento de 20% não retorna ao valor original:
            R$ 100 com 20% de desconto = R$ 80; R$ 80 com 20% de aumento = R$ 96 (e não R$ 100). Esse
            conceito é fundamental para entender financiamentos, investimentos e inflação.
          </p>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-8">
            Perguntas Frequentes
          </h3>

          <div className="space-y-4 mt-4">
            <details className="group bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4">
              <summary className="font-semibold text-gray-900 dark:text-white cursor-pointer">
                Como calcular porcentagem de um valor rapidamente?
              </summary>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                Para calcular 10% de qualquer valor, basta mover a vírgula uma casa para a esquerda
                (R$ 350 → R$ 35). Para 1%, mova duas casas (R$ 350 → R$ 3,50). A partir daí, combine:
                5% = metade de 10%; 15% = 10% + 5%; 25% = divide por 4; 20% = divide por 5; 50% = divide
                por 2. Com essas regras simples, você calcula a maioria das porcentagens de cabeça.
              </p>
            </details>

            <details className="group bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4">
              <summary className="font-semibold text-gray-900 dark:text-white cursor-pointer">
                Qual a diferença entre porcentagem e ponto percentual?
              </summary>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                Porcentagem e ponto percentual são conceitos diferentes. Se uma taxa sobe de 10% para
                12%, ela subiu 2 pontos percentuais, mas o aumento percentual foi de 20% (pois 2 é
                20% de 10). Essa distinção é muito importante em notícias sobre economia, taxas de
                juros (Selic), inflação e pesquisas eleitorais.
              </p>
            </details>

            <details className="group bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4">
              <summary className="font-semibold text-gray-900 dark:text-white cursor-pointer">
                Como calcular o desconto de uma promoção?
              </summary>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                Multiplique o preço original por (1 - desconto/100). Exemplo: produto de R$ 199,90
                com 25% de desconto = R$ 199,90 × 0,75 = R$ 149,93. Ou calcule o valor do desconto
                separadamente: R$ 199,90 × 0,25 = R$ 49,98 de desconto, e subtraia: R$ 199,90 - R$ 49,98
                = R$ 149,93.
              </p>
            </details>

            <details className="group bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4">
              <summary className="font-semibold text-gray-900 dark:text-white cursor-pointer">
                Como descobrir o preço original antes do desconto?
              </summary>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                Divida o preço com desconto por (1 - desconto/100). Exemplo: se você pagou R$ 150 em
                um produto com 25% de desconto, o preço original era R$ 150 ÷ 0,75 = R$ 200. Essa
                fórmula é útil para verificar se um desconto anunciado é real.
              </p>
            </details>
          </div>
        </div>
      </div>
    </>
  );
}

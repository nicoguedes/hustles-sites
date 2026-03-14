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
            A porcentagem é uma forma de expressar uma proporção em relação a 100. Para calcular
            X% de um valor, basta multiplicar o valor por X e dividir por 100.
          </p>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6">Fórmulas</h3>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li><strong>X% de Y:</strong> (X × Y) ÷ 100</li>
            <li><strong>X é quantos % de Y:</strong> (X ÷ Y) × 100</li>
            <li><strong>Aumento de X%:</strong> Valor × (1 + X ÷ 100)</li>
            <li><strong>Desconto de X%:</strong> Valor × (1 - X ÷ 100)</li>
            <li><strong>Diferença percentual:</strong> ((Novo - Antigo) ÷ Antigo) × 100</li>
          </ul>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6">Exemplos práticos</h3>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li>Desconto de 20% em R$ 150: R$ 150 × 0,80 = R$ 120</li>
            <li>Aumento de 10% em R$ 3.000: R$ 3.000 × 1,10 = R$ 3.300</li>
            <li>50 é 25% de 200: (50 ÷ 200) × 100 = 25%</li>
          </ul>
        </div>
      </div>
    </>
  );
}

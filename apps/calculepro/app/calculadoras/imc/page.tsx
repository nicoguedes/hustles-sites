'use client';

import { useState, useMemo } from 'react';

const faixas = [
  { min: 0, max: 16, label: 'Magreza grave', color: 'text-red-600 dark:text-red-400', bg: 'bg-red-50 dark:bg-red-950', border: 'border-red-200 dark:border-red-800' },
  { min: 16, max: 17, label: 'Magreza moderada', color: 'text-orange-600 dark:text-orange-400', bg: 'bg-orange-50 dark:bg-orange-950', border: 'border-orange-200 dark:border-orange-800' },
  { min: 17, max: 18.5, label: 'Magreza leve', color: 'text-yellow-600 dark:text-yellow-400', bg: 'bg-yellow-50 dark:bg-yellow-950', border: 'border-yellow-200 dark:border-yellow-800' },
  { min: 18.5, max: 25, label: 'Peso normal', color: 'text-green-600 dark:text-green-400', bg: 'bg-green-50 dark:bg-green-950', border: 'border-green-200 dark:border-green-800' },
  { min: 25, max: 30, label: 'Sobrepeso', color: 'text-yellow-600 dark:text-yellow-400', bg: 'bg-yellow-50 dark:bg-yellow-950', border: 'border-yellow-200 dark:border-yellow-800' },
  { min: 30, max: 35, label: 'Obesidade grau I', color: 'text-orange-600 dark:text-orange-400', bg: 'bg-orange-50 dark:bg-orange-950', border: 'border-orange-200 dark:border-orange-800' },
  { min: 35, max: 40, label: 'Obesidade grau II', color: 'text-red-600 dark:text-red-400', bg: 'bg-red-50 dark:bg-red-950', border: 'border-red-200 dark:border-red-800' },
  { min: 40, max: Infinity, label: 'Obesidade grau III', color: 'text-red-700 dark:text-red-300', bg: 'bg-red-100 dark:bg-red-900', border: 'border-red-300 dark:border-red-700' },
];

export default function IMCPage() {
  const [peso, setPeso] = useState(70);
  const [altura, setAltura] = useState(1.70);

  const resultado = useMemo(() => {
    if (altura <= 0 || peso <= 0) return null;
    const imc = peso / (altura * altura);
    const faixa = faixas.find((f) => imc >= f.min && imc < f.max) || faixas[faixas.length - 1];
    const pesoIdealMin = 18.5 * altura * altura;
    const pesoIdealMax = 24.9 * altura * altura;
    return { imc, faixa, pesoIdealMin, pesoIdealMax };
  }, [peso, altura]);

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
            name: 'Calculadora de IMC - CalculePro',
            url: 'https://calculepro.com.br/calculadoras/imc',
            description: 'Calcule seu Índice de Massa Corporal (IMC) e classificação OMS.',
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
                name: 'O que é IMC e como calcular?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'IMC significa Índice de Massa Corporal. É calculado dividindo o peso em quilogramas pelo quadrado da altura em metros (IMC = peso / altura²). Por exemplo, uma pessoa com 70 kg e 1,75 m tem IMC de 70 / (1,75 x 1,75) = 22,9, classificado como peso normal.',
                },
              },
              {
                '@type': 'Question',
                name: 'Qual o IMC ideal para adultos?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Segundo a Organização Mundial da Saúde (OMS), o IMC ideal para adultos está entre 18,5 e 24,9, classificado como peso normal. Abaixo de 18,5 indica magreza e acima de 25 indica sobrepeso. A partir de 30, considera-se obesidade em diferentes graus.',
                },
              },
              {
                '@type': 'Question',
                name: 'O IMC é confiável para todos?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'O IMC tem limitações. Ele não diferencia massa muscular de gordura corporal, então atletas podem ter IMC alto sem excesso de gordura. Também não considera a distribuição de gordura no corpo. Para uma avaliação completa, consulte um médico ou nutricionista.',
                },
              },
              {
                '@type': 'Question',
                name: 'IMC serve para crianças e adolescentes?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Não da mesma forma que para adultos. Para crianças e adolescentes, o IMC deve ser comparado com curvas de crescimento específicas por idade e sexo, chamadas de percentis. O pediatra é o profissional indicado para avaliar o peso de crianças e adolescentes.',
                },
              },
            ],
          }),
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Calculadora de IMC
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Calcule seu Índice de Massa Corporal e descubra sua classificação segundo a OMS.
          </p>
        </div>

        {/* Inputs */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 mb-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Peso (kg)
              </label>
              <input
                type="number"
                min={20}
                max={300}
                step={0.1}
                value={peso}
                onChange={(e) => setPeso(Number(e.target.value))}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Altura (m)
              </label>
              <input
                type="number"
                min={0.5}
                max={2.5}
                step={0.01}
                value={altura}
                onChange={(e) => setAltura(Number(e.target.value))}
                className={inputClass}
              />
            </div>
          </div>
        </div>

        {/* Result */}
        {resultado && (
          <div className={`rounded-2xl border ${resultado.faixa.border} ${resultado.faixa.bg} p-6 mb-6 text-center`}>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Seu IMC</p>
            <p className={`text-5xl font-extrabold ${resultado.faixa.color}`}>
              {resultado.imc.toFixed(1)}
            </p>
            <p className={`text-lg font-semibold mt-2 ${resultado.faixa.color}`}>
              {resultado.faixa.label}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">
              Peso ideal para sua altura: {resultado.pesoIdealMin.toFixed(1)} kg a {resultado.pesoIdealMax.toFixed(1)} kg
            </p>
          </div>
        )}

        {/* IMC Table */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 mb-6">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
            Tabela de classificação — OMS
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-gray-700">
                  <th className="py-2 pr-4">IMC</th>
                  <th className="py-2">Classificação</th>
                </tr>
              </thead>
              <tbody>
                {faixas.map((f, i) => (
                  <tr
                    key={i}
                    className={`border-b border-gray-100 dark:border-gray-800 ${
                      resultado && resultado.faixa === f ? f.bg : ''
                    }`}
                  >
                    <td className="py-2 pr-4 text-gray-700 dark:text-gray-300">
                      {f.max === Infinity ? `> ${f.min}` : `${f.min} – ${f.max}`}
                    </td>
                    <td className={`py-2 font-medium ${resultado && resultado.faixa === f ? f.color : 'text-gray-700 dark:text-gray-300'}`}>
                      {f.label}
                      {resultado && resultado.faixa === f && ' ←'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* SEO Content */}
        <div className="prose prose-gray dark:prose-invert max-w-none mt-10">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            O que é o IMC?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            O Índice de Massa Corporal (IMC) é uma medida internacional usada para avaliar se uma
            pessoa está dentro do peso ideal. É calculado dividindo o peso (em kg) pelo quadrado
            da altura (em metros): IMC = peso ÷ altura².
          </p>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6">
            Limitações do IMC
          </h3>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li>Não diferencia massa muscular de gordura corporal</li>
            <li>Não considera a distribuição de gordura no corpo</li>
            <li>Atletas e pessoas musculosas podem ter IMC alto sem ter excesso de gordura</li>
            <li>Idosos podem ter IMC normal mas com excesso de gordura</li>
            <li>Não é indicado para crianças e adolescentes (usar curvas de crescimento)</li>
          </ul>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6">
            Quando procurar um médico?
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            O IMC é apenas uma referência. Para uma avaliação completa do seu estado de saúde,
            consulte um médico ou nutricionista que poderá considerar outros fatores como
            composição corporal, circunferência abdominal e histórico clínico.
          </p>
        </div>
      </div>
    </>
  );
}

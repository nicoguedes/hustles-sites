'use client';

import { useState } from 'react';
import { AdPlaceholder } from '../../../components/AdPlaceholder';

type Mode = 'pourcentageDe' | 'estQuelPourcentage' | 'variation';

export default function CalculatricePourcentagePage() {
  const [mode, setMode] = useState<Mode>('pourcentageDe');

  // Mode 1: Combien fait X% de Y ?
  const [pctValue, setPctValue] = useState<string>('15');
  const [pctOf, setPctOf] = useState<string>('200');

  // Mode 2: X est quel % de Y ?
  const [partValue, setPartValue] = useState<string>('30');
  const [totalValue, setTotalValue] = useState<string>('200');

  // Mode 3: Variation en % de X à Y
  const [fromValue, setFromValue] = useState<string>('80');
  const [toValue, setToValue] = useState<string>('100');

  // Calculations
  const result1 = ((parseFloat(pctValue) || 0) / 100) * (parseFloat(pctOf) || 0);
  const result2 =
    (parseFloat(totalValue) || 0) !== 0
      ? ((parseFloat(partValue) || 0) / (parseFloat(totalValue) || 1)) * 100
      : 0;
  const fromNum = parseFloat(fromValue) || 0;
  const toNum = parseFloat(toValue) || 0;
  const result3 = fromNum !== 0 ? ((toNum - fromNum) / Math.abs(fromNum)) * 100 : 0;

  const modes: { key: Mode; label: string }[] = [
    { key: 'pourcentageDe', label: 'Combien fait X % de Y ?' },
    { key: 'estQuelPourcentage', label: 'X est quel % de Y ?' },
    { key: 'variation', label: 'Variation en %' },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Calculatrice de pourcentage',
            url: 'https://calcfree.org/fr/calculatrices/pourcentage',
            applicationCategory: 'UtilitiesApplication',
            operatingSystem: 'Any',
            inLanguage: 'fr',
            description:
              'Calculez des pourcentages facilement : pourcentage d\'un nombre, proportion, variation en pourcentage.',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
          }),
        }}
      />

      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Calculatrice de pourcentage
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Calculez des pourcentages, des proportions et des variations
          en un instant.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
        <div className="space-y-8">
          {/* Mode selector */}
          <div className="calc-card">
            <div className="flex flex-wrap gap-2">
              {modes.map((m) => (
                <button
                  key={m.key}
                  type="button"
                  onClick={() => setMode(m.key)}
                  className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                    mode === m.key
                      ? 'bg-emerald-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          {/* Mode 1: X% de Y */}
          {mode === 'pourcentageDe' && (
            <div className="calc-card">
              <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
                Combien fait X % de Y ?
              </h2>
              <div className="flex flex-wrap items-end gap-3">
                <div>
                  <label htmlFor="pctValue" className="calc-label">
                    Pourcentage
                  </label>
                  <div className="flex items-center gap-1">
                    <input
                      id="pctValue"
                      type="number"
                      className="calc-input w-28"
                      value={pctValue}
                      onChange={(e) => setPctValue(e.target.value)}
                      step="0.1"
                    />
                    <span className="text-gray-500 dark:text-gray-400">%</span>
                  </div>
                </div>
                <span className="pb-2 text-lg font-medium text-gray-500 dark:text-gray-400">
                  de
                </span>
                <div>
                  <label htmlFor="pctOf" className="calc-label">
                    Nombre
                  </label>
                  <input
                    id="pctOf"
                    type="number"
                    className="calc-input w-36"
                    value={pctOf}
                    onChange={(e) => setPctOf(e.target.value)}
                    step="1"
                  />
                </div>
                <span className="pb-2 text-lg font-medium text-gray-500 dark:text-gray-400">
                  =
                </span>
                <div className="rounded-lg bg-emerald-50 px-6 py-3 dark:bg-emerald-900/20">
                  <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                    {result1.toLocaleString('fr-FR', { maximumFractionDigits: 4 })}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Mode 2: X est quel % de Y */}
          {mode === 'estQuelPourcentage' && (
            <div className="calc-card">
              <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
                X est quel pourcentage de Y ?
              </h2>
              <div className="flex flex-wrap items-end gap-3">
                <div>
                  <label htmlFor="partValue" className="calc-label">
                    Valeur
                  </label>
                  <input
                    id="partValue"
                    type="number"
                    className="calc-input w-36"
                    value={partValue}
                    onChange={(e) => setPartValue(e.target.value)}
                    step="1"
                  />
                </div>
                <span className="pb-2 text-lg font-medium text-gray-500 dark:text-gray-400">
                  est quel % de
                </span>
                <div>
                  <label htmlFor="totalValue" className="calc-label">
                    Total
                  </label>
                  <input
                    id="totalValue"
                    type="number"
                    className="calc-input w-36"
                    value={totalValue}
                    onChange={(e) => setTotalValue(e.target.value)}
                    step="1"
                  />
                </div>
                <span className="pb-2 text-lg font-medium text-gray-500 dark:text-gray-400">
                  =
                </span>
                <div className="rounded-lg bg-emerald-50 px-6 py-3 dark:bg-emerald-900/20">
                  <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                    {result2.toLocaleString('fr-FR', { maximumFractionDigits: 2 })} %
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Mode 3: Variation en % */}
          {mode === 'variation' && (
            <div className="calc-card">
              <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
                Variation en pourcentage de X à Y
              </h2>
              <div className="flex flex-wrap items-end gap-3">
                <div>
                  <label htmlFor="fromValue" className="calc-label">
                    De
                  </label>
                  <input
                    id="fromValue"
                    type="number"
                    className="calc-input w-36"
                    value={fromValue}
                    onChange={(e) => setFromValue(e.target.value)}
                    step="1"
                  />
                </div>
                <span className="pb-2 text-lg font-medium text-gray-500 dark:text-gray-400">
                  à
                </span>
                <div>
                  <label htmlFor="toValue" className="calc-label">
                    À
                  </label>
                  <input
                    id="toValue"
                    type="number"
                    className="calc-input w-36"
                    value={toValue}
                    onChange={(e) => setToValue(e.target.value)}
                    step="1"
                  />
                </div>
                <span className="pb-2 text-lg font-medium text-gray-500 dark:text-gray-400">
                  =
                </span>
                <div className={`rounded-lg px-6 py-3 ${
                  result3 >= 0
                    ? 'bg-emerald-50 dark:bg-emerald-900/20'
                    : 'bg-red-50 dark:bg-red-900/20'
                }`}>
                  <p className={`text-2xl font-bold ${
                    result3 >= 0
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-red-600 dark:text-red-400'
                  }`}>
                    {result3 >= 0 ? '+' : ''}{result3.toLocaleString('fr-FR', { maximumFractionDigits: 2 })} %
                  </p>
                </div>
              </div>
            </div>
          )}

          <AdPlaceholder format="banner" />

          {/* SEO Content */}
          <div className="calc-card prose prose-gray max-w-none dark:prose-invert">
            <h2>Comment calculer un pourcentage ?</h2>
            <p>
              Le pourcentage est un rapport exprimé sur une base de 100. Il
              permet de comparer des proportions, d&apos;exprimer des
              variations ou de calculer des remises et des taxes.
            </p>

            <h3>Les trois calculs les plus courants</h3>
            <ul>
              <li>
                <strong>X % de Y</strong> : multipliez Y par X et divisez par
                100. Par exemple, 20 % de 150 = 150 &times; 20 / 100 = 30.
              </li>
              <li>
                <strong>X est quel % de Y</strong> : divisez X par Y et
                multipliez par 100. Par exemple, 30 est quel % de 200 ?
                30 / 200 &times; 100 = 15 %.
              </li>
              <li>
                <strong>Variation en %</strong> : calculez la différence entre
                la nouvelle valeur et l&apos;ancienne, divisez par
                l&apos;ancienne et multipliez par 100. Par exemple, de 80 à
                100 : (100 - 80) / 80 &times; 100 = 25 %.
              </li>
            </ul>

            <h3>Utilisations courantes des pourcentages</h3>
            <ul>
              <li>Calculer une remise ou une promotion en magasin</li>
              <li>Déterminer la TVA sur un prix hors taxes</li>
              <li>Évaluer la variation d&apos;un prix ou d&apos;un salaire</li>
              <li>Calculer des taux de rendement sur un investissement</li>
              <li>Exprimer des statistiques et des résultats de sondages</li>
            </ul>
          </div>
        </div>

        {/* Sidebar ad */}
        <aside className="hidden lg:block">
          <AdPlaceholder format="sidebar" />
        </aside>
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import { AdPlaceholder } from '../../../components/AdPlaceholder';

type Mode = 'of' | 'is' | 'change';

export default function ProzentrechnerPage() {
  const [mode, setMode] = useState<Mode>('of');

  // Modus 1: Was ist X% von Y?
  const [pctOf_x, setPctOf_x] = useState('25');
  const [pctOf_y, setPctOf_y] = useState('200');

  // Modus 2: X ist wieviel % von Y?
  const [is_x, setIs_x] = useState('50');
  const [is_y, setIs_y] = useState('200');

  // Modus 3: Prozentuale Änderung von X zu Y
  const [change_x, setChange_x] = useState('80');
  const [change_y, setChange_y] = useState('100');

  const tabs: { key: Mode; label: string }[] = [
    { key: 'of', label: 'X% von Y' },
    { key: 'is', label: 'X ist wieviel % von Y' },
    { key: 'change', label: 'Prozentuale Änderung' },
  ];

  const resultOf = ((parseFloat(pctOf_x) || 0) / 100) * (parseFloat(pctOf_y) || 0);
  const resultIs =
    (parseFloat(is_y) || 0) !== 0
      ? ((parseFloat(is_x) || 0) / (parseFloat(is_y) || 0)) * 100
      : 0;
  const resultChange =
    (parseFloat(change_x) || 0) !== 0
      ? (((parseFloat(change_y) || 0) - (parseFloat(change_x) || 0)) /
          Math.abs(parseFloat(change_x) || 1)) *
        100
      : 0;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Prozentrechner',
            url: 'https://calcfree.org/de/rechner/prozent',
            applicationCategory: 'UtilitiesApplication',
            operatingSystem: 'Any',
            inLanguage: 'de',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
          }),
        }}
      />

      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Prozentrechner
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Berechnen Sie Prozentsätze schnell in drei verschiedenen Modi.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
        <div className="space-y-8">
          <div className="calc-card">
            {/* Tabs */}
            <div className="mb-6 flex gap-1 rounded-lg bg-gray-100 p-1 dark:bg-gray-700">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setMode(tab.key)}
                  className={`flex-1 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                    mode === tab.key
                      ? 'bg-white text-primary-600 shadow-sm dark:bg-gray-600 dark:text-primary-400'
                      : 'text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Modus: Was ist X% von Y? */}
            {mode === 'of' && (
              <div>
                <p className="mb-4 text-lg font-medium text-gray-700 dark:text-gray-300">
                  Was ist <span className="text-primary-600 dark:text-primary-400">X%</span> von{' '}
                  <span className="text-primary-600 dark:text-primary-400">Y</span>?
                </p>
                <div className="flex items-center gap-3">
                  <div className="flex-1">
                    <label htmlFor="pctOf_x" className="calc-label">Prozentsatz (%)</label>
                    <input
                      id="pctOf_x"
                      type="number"
                      className="calc-input"
                      value={pctOf_x}
                      onChange={(e) => setPctOf_x(e.target.value)}
                    />
                  </div>
                  <span className="mt-6 text-lg text-gray-400">von</span>
                  <div className="flex-1">
                    <label htmlFor="pctOf_y" className="calc-label">Zahl</label>
                    <input
                      id="pctOf_y"
                      type="number"
                      className="calc-input"
                      value={pctOf_y}
                      onChange={(e) => setPctOf_y(e.target.value)}
                    />
                  </div>
                </div>
                <div className="mt-6 rounded-lg bg-primary-50 p-4 text-center dark:bg-primary-900/20">
                  <p className="text-sm text-gray-500 dark:text-gray-400">Ergebnis</p>
                  <p className="calc-result">
                    {resultOf.toLocaleString('de-DE', { maximumFractionDigits: 4 })}
                  </p>
                </div>
              </div>
            )}

            {/* Modus: X ist wieviel % von Y? */}
            {mode === 'is' && (
              <div>
                <p className="mb-4 text-lg font-medium text-gray-700 dark:text-gray-300">
                  <span className="text-primary-600 dark:text-primary-400">X</span> ist wieviel % von{' '}
                  <span className="text-primary-600 dark:text-primary-400">Y</span>?
                </p>
                <div className="flex items-center gap-3">
                  <div className="flex-1">
                    <label htmlFor="is_x" className="calc-label">Wert (X)</label>
                    <input
                      id="is_x"
                      type="number"
                      className="calc-input"
                      value={is_x}
                      onChange={(e) => setIs_x(e.target.value)}
                    />
                  </div>
                  <span className="mt-6 text-lg text-gray-400">von</span>
                  <div className="flex-1">
                    <label htmlFor="is_y" className="calc-label">Gesamt (Y)</label>
                    <input
                      id="is_y"
                      type="number"
                      className="calc-input"
                      value={is_y}
                      onChange={(e) => setIs_y(e.target.value)}
                    />
                  </div>
                </div>
                <div className="mt-6 rounded-lg bg-primary-50 p-4 text-center dark:bg-primary-900/20">
                  <p className="text-sm text-gray-500 dark:text-gray-400">Ergebnis</p>
                  <p className="calc-result">
                    {resultIs.toLocaleString('de-DE', { maximumFractionDigits: 4 })}%
                  </p>
                </div>
              </div>
            )}

            {/* Modus: Prozentuale Änderung */}
            {mode === 'change' && (
              <div>
                <p className="mb-4 text-lg font-medium text-gray-700 dark:text-gray-300">
                  Prozentuale Änderung von{' '}
                  <span className="text-primary-600 dark:text-primary-400">X</span> zu{' '}
                  <span className="text-primary-600 dark:text-primary-400">Y</span>
                </p>
                <div className="flex items-center gap-3">
                  <div className="flex-1">
                    <label htmlFor="change_x" className="calc-label">Von (X)</label>
                    <input
                      id="change_x"
                      type="number"
                      className="calc-input"
                      value={change_x}
                      onChange={(e) => setChange_x(e.target.value)}
                    />
                  </div>
                  <span className="mt-6 text-lg text-gray-400">zu</span>
                  <div className="flex-1">
                    <label htmlFor="change_y" className="calc-label">Zu (Y)</label>
                    <input
                      id="change_y"
                      type="number"
                      className="calc-input"
                      value={change_y}
                      onChange={(e) => setChange_y(e.target.value)}
                    />
                  </div>
                </div>
                <div className="mt-6 rounded-lg bg-primary-50 p-4 text-center dark:bg-primary-900/20">
                  <p className="text-sm text-gray-500 dark:text-gray-400">Ergebnis</p>
                  <p
                    className={`text-3xl font-bold ${
                      resultChange >= 0
                        ? 'text-green-600 dark:text-green-400'
                        : 'text-red-600 dark:text-red-400'
                    }`}
                  >
                    {resultChange >= 0 ? '+' : ''}
                    {resultChange.toLocaleString('de-DE', { maximumFractionDigits: 4 })}%
                  </p>
                </div>
              </div>
            )}
          </div>

          <AdPlaceholder format="rectangle" />

          {/* SEO Content */}
          <div className="calc-card prose prose-sm max-w-none dark:prose-invert">
            <h2>Wie benutzt man den Prozentrechner?</h2>
            <p>
              Wählen Sie einen der drei Modi: Berechnen Sie, was X% von einer Zahl ist,
              finden Sie heraus, welcher Prozentsatz ein Wert von einem Gesamtwert darstellt,
              oder berechnen Sie die prozentuale Änderung zwischen zwei Werten.
            </p>
          </div>
        </div>

        <aside className="hidden lg:block">
          <AdPlaceholder format="sidebar" />
        </aside>
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import { AdPlaceholder } from '../../components/AdPlaceholder';

type Mode = 'of' | 'is' | 'change';

export default function PercentageCalculatorPage() {
  const [mode, setMode] = useState<Mode>('of');

  // Mode 1: What is X% of Y?
  const [pctOf_x, setPctOf_x] = useState('25');
  const [pctOf_y, setPctOf_y] = useState('200');

  // Mode 2: X is what % of Y?
  const [is_x, setIs_x] = useState('50');
  const [is_y, setIs_y] = useState('200');

  // Mode 3: % change from X to Y
  const [change_x, setChange_x] = useState('80');
  const [change_y, setChange_y] = useState('100');

  const tabs: { key: Mode; label: string }[] = [
    { key: 'of', label: 'X% of Y' },
    { key: 'is', label: 'X is what % of Y' },
    { key: 'change', label: '% Change' },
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
            name: 'Percentage Calculator',
            url: 'https://calcfree.org/calculators/percentage',
            applicationCategory: 'UtilitiesApplication',
            operatingSystem: 'Any',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
          }),
        }}
      />

      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Percentage Calculator
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Calculate percentages quickly with three different modes.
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

            {/* Mode: What is X% of Y? */}
            {mode === 'of' && (
              <div>
                <p className="mb-4 text-lg font-medium text-gray-700 dark:text-gray-300">
                  What is <span className="text-primary-600 dark:text-primary-400">X%</span> of{' '}
                  <span className="text-primary-600 dark:text-primary-400">Y</span>?
                </p>
                <div className="flex items-center gap-3">
                  <div className="flex-1">
                    <label htmlFor="pctOf_x" className="calc-label">Percentage (%)</label>
                    <input
                      id="pctOf_x"
                      type="number"
                      className="calc-input"
                      value={pctOf_x}
                      onChange={(e) => setPctOf_x(e.target.value)}
                    />
                  </div>
                  <span className="mt-6 text-lg text-gray-400">of</span>
                  <div className="flex-1">
                    <label htmlFor="pctOf_y" className="calc-label">Number</label>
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
                  <p className="text-sm text-gray-500 dark:text-gray-400">Result</p>
                  <p className="calc-result">
                    {resultOf.toLocaleString('en-US', { maximumFractionDigits: 4 })}
                  </p>
                </div>
              </div>
            )}

            {/* Mode: X is what % of Y? */}
            {mode === 'is' && (
              <div>
                <p className="mb-4 text-lg font-medium text-gray-700 dark:text-gray-300">
                  <span className="text-primary-600 dark:text-primary-400">X</span> is what % of{' '}
                  <span className="text-primary-600 dark:text-primary-400">Y</span>?
                </p>
                <div className="flex items-center gap-3">
                  <div className="flex-1">
                    <label htmlFor="is_x" className="calc-label">Value (X)</label>
                    <input
                      id="is_x"
                      type="number"
                      className="calc-input"
                      value={is_x}
                      onChange={(e) => setIs_x(e.target.value)}
                    />
                  </div>
                  <span className="mt-6 text-lg text-gray-400">of</span>
                  <div className="flex-1">
                    <label htmlFor="is_y" className="calc-label">Total (Y)</label>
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
                  <p className="text-sm text-gray-500 dark:text-gray-400">Result</p>
                  <p className="calc-result">
                    {resultIs.toLocaleString('en-US', { maximumFractionDigits: 4 })}%
                  </p>
                </div>
              </div>
            )}

            {/* Mode: % change */}
            {mode === 'change' && (
              <div>
                <p className="mb-4 text-lg font-medium text-gray-700 dark:text-gray-300">
                  Percentage change from{' '}
                  <span className="text-primary-600 dark:text-primary-400">X</span> to{' '}
                  <span className="text-primary-600 dark:text-primary-400">Y</span>
                </p>
                <div className="flex items-center gap-3">
                  <div className="flex-1">
                    <label htmlFor="change_x" className="calc-label">From (X)</label>
                    <input
                      id="change_x"
                      type="number"
                      className="calc-input"
                      value={change_x}
                      onChange={(e) => setChange_x(e.target.value)}
                    />
                  </div>
                  <span className="mt-6 text-lg text-gray-400">to</span>
                  <div className="flex-1">
                    <label htmlFor="change_y" className="calc-label">To (Y)</label>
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
                  <p className="text-sm text-gray-500 dark:text-gray-400">Result</p>
                  <p
                    className={`text-3xl font-bold ${
                      resultChange >= 0
                        ? 'text-green-600 dark:text-green-400'
                        : 'text-red-600 dark:text-red-400'
                    }`}
                  >
                    {resultChange >= 0 ? '+' : ''}
                    {resultChange.toLocaleString('en-US', { maximumFractionDigits: 4 })}%
                  </p>
                </div>
              </div>
            )}
          </div>

          <AdPlaceholder format="rectangle" />
        </div>

        <aside className="hidden lg:block">
          <AdPlaceholder format="sidebar" />
        </aside>
      </div>
    </div>
  );
}

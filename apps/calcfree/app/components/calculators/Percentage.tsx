'use client';

import { useState } from 'react';
import { type Locale, localeConfig } from '../../i18n/config';
import { type Dictionary } from '../../i18n/dictionaries';

type Mode = 'of' | 'is' | 'change';

export function Percentage({ locale, t }: { locale: Locale; t: Dictionary['percentage'] }) {
  const [mode, setMode] = useState<Mode>('of');
  const [pctOf_x, setPctOf_x] = useState('25');
  const [pctOf_y, setPctOf_y] = useState('200');
  const [is_x, setIs_x] = useState('50');
  const [is_y, setIs_y] = useState('200');
  const [change_x, setChange_x] = useState('80');
  const [change_y, setChange_y] = useState('100');

  const cfg = localeConfig[locale];
  const tabs: { key: Mode; label: string }[] = [
    { key: 'of', label: t.tabOf },
    { key: 'is', label: t.tabIs },
    { key: 'change', label: t.tabChange },
  ];

  const resultOf = ((parseFloat(pctOf_x) || 0) / 100) * (parseFloat(pctOf_y) || 0);
  const resultIs = (parseFloat(is_y) || 0) !== 0 ? ((parseFloat(is_x) || 0) / (parseFloat(is_y) || 0)) * 100 : 0;
  const resultChange = (parseFloat(change_x) || 0) !== 0 ? (((parseFloat(change_y) || 0) - (parseFloat(change_x) || 0)) / Math.abs(parseFloat(change_x) || 1)) * 100 : 0;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebApplication', name: t.title, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', inLanguage: cfg.lang, offers: { '@type': 'Offer', price: '0', priceCurrency: cfg.currency } }) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: [
              {
                '@type': 'Question',
                name: 'How do I calculate a percentage of a number?',
                acceptedAnswer: { '@type': 'Answer', text: 'To calculate a percentage of a number, multiply the number by the percentage and divide by 100. For example, 25% of 200 is (25 x 200) / 100 = 50.' },
              },
              {
                '@type': 'Question',
                name: 'How do I find what percentage one number is of another?',
                acceptedAnswer: { '@type': 'Answer', text: 'Divide the part by the whole and multiply by 100. For example, to find what percentage 50 is of 200: (50 / 200) x 100 = 25%.' },
              },
              {
                '@type': 'Question',
                name: 'How do I calculate percentage change?',
                acceptedAnswer: { '@type': 'Answer', text: 'Subtract the old value from the new value, divide by the absolute value of the old value, and multiply by 100. A positive result means an increase, while a negative result means a decrease.' },
              },
            ],
          }),
        }}
      />

      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{t.title}</h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">{t.subtitle}</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
        <div className="space-y-8">
          <div className="calc-card">
            <div className="mb-6 flex gap-1 rounded-lg bg-gray-100 p-1 dark:bg-gray-700">
              {tabs.map((tab) => (
                <button key={tab.key} onClick={() => setMode(tab.key)} className={`flex-1 rounded-md px-3 py-2 text-sm font-medium transition-colors ${mode === tab.key ? 'bg-white text-primary-600 shadow-sm dark:bg-gray-600 dark:text-primary-400' : 'text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white'}`}>
                  {tab.label}
                </button>
              ))}
            </div>

            {mode === 'of' && (
              <div>
                <p className="mb-4 text-lg font-medium text-gray-700 dark:text-gray-300">{t.whatIsXOfY}</p>
                <div className="flex items-center gap-3">
                  <div className="flex-1">
                    <label htmlFor="pctOf_x" className="calc-label">{t.percentageLabel}</label>
                    <input id="pctOf_x" type="number" className="calc-input" value={pctOf_x} onChange={(e) => setPctOf_x(e.target.value)} />
                  </div>
                  <span className="mt-6 text-lg text-gray-400">{t.of}</span>
                  <div className="flex-1">
                    <label htmlFor="pctOf_y" className="calc-label">{t.numberLabel}</label>
                    <input id="pctOf_y" type="number" className="calc-input" value={pctOf_y} onChange={(e) => setPctOf_y(e.target.value)} />
                  </div>
                </div>
                <div className="mt-6 rounded-lg bg-primary-50 p-4 text-center dark:bg-primary-900/20">
                  <p className="text-sm text-gray-500 dark:text-gray-400">{t.result}</p>
                  <p className="calc-result">{resultOf.toLocaleString(cfg.currencyLocale, { maximumFractionDigits: 4 })}</p>
                </div>
              </div>
            )}

            {mode === 'is' && (
              <div>
                <p className="mb-4 text-lg font-medium text-gray-700 dark:text-gray-300">{t.xIsWhatOfY}</p>
                <div className="flex items-center gap-3">
                  <div className="flex-1">
                    <label htmlFor="is_x" className="calc-label">{t.valueX}</label>
                    <input id="is_x" type="number" className="calc-input" value={is_x} onChange={(e) => setIs_x(e.target.value)} />
                  </div>
                  <span className="mt-6 text-lg text-gray-400">{t.of}</span>
                  <div className="flex-1">
                    <label htmlFor="is_y" className="calc-label">{t.totalY}</label>
                    <input id="is_y" type="number" className="calc-input" value={is_y} onChange={(e) => setIs_y(e.target.value)} />
                  </div>
                </div>
                <div className="mt-6 rounded-lg bg-primary-50 p-4 text-center dark:bg-primary-900/20">
                  <p className="text-sm text-gray-500 dark:text-gray-400">{t.result}</p>
                  <p className="calc-result">{resultIs.toLocaleString(cfg.currencyLocale, { maximumFractionDigits: 4 })}%</p>
                </div>
              </div>
            )}

            {mode === 'change' && (
              <div>
                <p className="mb-4 text-lg font-medium text-gray-700 dark:text-gray-300">{t.changeFromXToY}</p>
                <div className="flex items-center gap-3">
                  <div className="flex-1">
                    <label htmlFor="change_x" className="calc-label">{t.fromX}</label>
                    <input id="change_x" type="number" className="calc-input" value={change_x} onChange={(e) => setChange_x(e.target.value)} />
                  </div>
                  <span className="mt-6 text-lg text-gray-400">{t.to}</span>
                  <div className="flex-1">
                    <label htmlFor="change_y" className="calc-label">{t.toY}</label>
                    <input id="change_y" type="number" className="calc-input" value={change_y} onChange={(e) => setChange_y(e.target.value)} />
                  </div>
                </div>
                <div className="mt-6 rounded-lg bg-primary-50 p-4 text-center dark:bg-primary-900/20">
                  <p className="text-sm text-gray-500 dark:text-gray-400">{t.result}</p>
                  <p className={`text-3xl font-bold ${resultChange >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                    {resultChange >= 0 ? '+' : ''}{resultChange.toLocaleString(cfg.currencyLocale, { maximumFractionDigits: 4 })}%
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
        <aside className="hidden lg:block" />
      </div>
    </div>
  );
}

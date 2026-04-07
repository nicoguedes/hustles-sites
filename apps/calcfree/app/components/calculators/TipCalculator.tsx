'use client';

import { useState } from 'react';
import { type Locale, localeConfig } from '../../i18n/config';
import { type Dictionary } from '../../i18n/dictionaries';

export function TipCalculator({ locale, t }: { locale: Locale; t: Dictionary['tipCalculator'] }) {
  const cfg = localeConfig[locale];
  const [billAmount, setBillAmount] = useState('85.00');
  const [tipPercent, setTipPercent] = useState('18');
  const [splitCount, setSplitCount] = useState('2');

  const bill = parseFloat(billAmount) || 0;
  const tip = parseFloat(tipPercent) || 0;
  const split = Math.max(1, parseInt(splitCount) || 1);

  const tipAmount = bill * (tip / 100);
  const totalAmount = bill + tipAmount;
  const perPerson = totalAmount / split;
  const tipPerPerson = tipAmount / split;

  const fmt = (v: number) => new Intl.NumberFormat(cfg.currencyLocale, { style: 'currency', currency: cfg.currency }).format(v);

  const presets = [10, 15, 18, 20, 25];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebApplication', name: t.title, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', inLanguage: cfg.lang, offers: { '@type': 'Offer', price: '0', priceCurrency: cfg.currency } }) }} />

      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{t.title}</h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">{t.subtitle}</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
        <div className="space-y-8">
          <div className="calc-card">
            <div className="space-y-4">
              <div>
                <label htmlFor="billAmount" className="calc-label">{t.billAmount}</label>
                <input id="billAmount" type="number" className="calc-input" value={billAmount} onChange={(e) => setBillAmount(e.target.value)} min="0" step="0.01" />
              </div>

              <div>
                <label htmlFor="tipPercent" className="calc-label">{t.tipPercentage}</label>
                <input id="tipPercent" type="number" className="calc-input" value={tipPercent} onChange={(e) => setTipPercent(e.target.value)} min="0" max="100" />
                <div className="mt-2 flex gap-2">
                  {presets.map((p) => (
                    <button key={p} onClick={() => setTipPercent(String(p))} className={`rounded-md px-3 py-1 text-sm font-medium transition-colors ${parseInt(tipPercent) === p ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600'}`}>
                      {p}%
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="splitCount" className="calc-label">{t.splitBetween}</label>
                <input id="splitCount" type="number" className="calc-input" value={splitCount} onChange={(e) => setSplitCount(e.target.value)} min="1" max="100" />
              </div>
            </div>

            <div className="mt-6 space-y-3 rounded-lg bg-primary-50 p-6 dark:bg-primary-900/20">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">{t.tipAmount}</span>
                <span className="font-semibold text-gray-900 dark:text-white">{fmt(tipAmount)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">{t.totalAmount}</span>
                <span className="text-2xl font-bold text-primary-600 dark:text-primary-400">{fmt(totalAmount)}</span>
              </div>
              {split > 1 && (
                <>
                  <hr className="border-gray-200 dark:border-gray-700" />
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">{t.perPerson}</span>
                    <span className="text-xl font-bold text-gray-900 dark:text-white">{fmt(perPerson)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">{t.tipPerPerson}</span>
                    <span className="font-semibold text-gray-900 dark:text-white">{fmt(tipPerPerson)}</span>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
        <aside className="hidden lg:block" />
      </div>
    </div>
  );
}

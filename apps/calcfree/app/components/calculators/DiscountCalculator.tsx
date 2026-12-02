'use client';

import { useState } from 'react';
import { type Locale, localeConfig } from '../../i18n/config';
import { type Dictionary } from '../../i18n/dictionaries';

export function DiscountCalculator({ locale, t }: { locale: Locale; t: Dictionary['discountCalculator'] }) {
  const cfg = localeConfig[locale];
  const [originalPrice, setOriginalPrice] = useState('199.99');
  const [discountPercent, setDiscountPercent] = useState('25');

  const price = parseFloat(originalPrice) || 0;
  const discount = Math.min(100, Math.max(0, parseFloat(discountPercent) || 0)); // a discount > 100% would give a negative price

  const savings = price * (discount / 100);
  const finalPrice = price - savings;

  const fmt = (v: number) => new Intl.NumberFormat(cfg.currencyLocale, { style: 'currency', currency: cfg.currency }).format(v);

  const presets = [10, 15, 20, 25, 30, 40, 50];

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
                <label htmlFor="originalPrice" className="calc-label">{t.originalPrice}</label>
                <input id="originalPrice" type="number" className="calc-input" value={originalPrice} onChange={(e) => setOriginalPrice(e.target.value)} min="0" step="0.01" />
              </div>

              <div>
                <label htmlFor="discountPercent" className="calc-label">{t.discountPercent}</label>
                <input id="discountPercent" type="number" className="calc-input" value={discountPercent} onChange={(e) => setDiscountPercent(e.target.value)} min="0" max="100" />
                <div className="mt-2 flex flex-wrap gap-2">
                  {presets.map((p) => (
                    <button key={p} onClick={() => setDiscountPercent(String(p))} className={`rounded-md px-3 py-1 text-sm font-medium transition-colors ${parseInt(discountPercent) === p ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600'}`}>
                      {p}%
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-3 rounded-lg bg-primary-50 p-6 dark:bg-primary-900/20">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">{t.originalPriceLabel}</span>
                <span className="font-semibold text-gray-900 line-through dark:text-white">{fmt(price)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">{t.youSave}</span>
                <span className="font-semibold text-green-600 dark:text-green-400">-{fmt(savings)} ({discount}%)</span>
              </div>
              <hr className="border-gray-200 dark:border-gray-700" />
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">{t.finalPrice}</span>
                <span className="text-3xl font-bold text-primary-600 dark:text-primary-400">{fmt(finalPrice)}</span>
              </div>
            </div>
          </div>
        </div>
        <aside className="hidden lg:block" />
      </div>
    </div>
  );
}

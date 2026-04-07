'use client';

import { useState } from 'react';
import { type Locale, localeConfig } from '../../i18n/config';
import { type Dictionary } from '../../i18n/dictionaries';

export function FuelCost({ locale, t }: { locale: Locale; t: Dictionary['fuelCost'] }) {
  const cfg = localeConfig[locale];
  const isUS = locale === 'en';

  const [distance, setDistance] = useState(isUS ? '300' : '500');
  const [efficiency, setEfficiency] = useState(isUS ? '25' : '8');
  const [fuelPrice, setFuelPrice] = useState(isUS ? '3.50' : '1.80');

  const dist = parseFloat(distance) || 0;
  const eff = parseFloat(efficiency) || 0;
  const price = parseFloat(fuelPrice) || 0;

  // US: miles per gallon -> gallons = distance / efficiency
  // Metric: L/100km -> liters = distance * efficiency / 100
  const fuelNeeded = isUS
    ? (eff > 0 ? dist / eff : 0)
    : (dist * eff / 100);
  const totalCost = fuelNeeded * price;
  const costPerUnit = dist > 0 ? totalCost / dist : 0;

  const fmt = (v: number) => new Intl.NumberFormat(cfg.currencyLocale, { style: 'currency', currency: cfg.currency }).format(v);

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
                <label htmlFor="distance" className="calc-label">{t.distance}</label>
                <input id="distance" type="number" className="calc-input" value={distance} onChange={(e) => setDistance(e.target.value)} min="0" />
              </div>
              <div>
                <label htmlFor="efficiency" className="calc-label">{t.fuelEfficiency}</label>
                <input id="efficiency" type="number" className="calc-input" value={efficiency} onChange={(e) => setEfficiency(e.target.value)} min="0" step="0.1" />
              </div>
              <div>
                <label htmlFor="fuelPrice" className="calc-label">{t.fuelPrice}</label>
                <input id="fuelPrice" type="number" className="calc-input" value={fuelPrice} onChange={(e) => setFuelPrice(e.target.value)} min="0" step="0.01" />
              </div>
            </div>

            <div className="mt-6 space-y-3 rounded-lg bg-primary-50 p-6 dark:bg-primary-900/20">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">{t.fuelNeeded}</span>
                <span className="font-semibold text-gray-900 dark:text-white">{fuelNeeded.toLocaleString(cfg.currencyLocale, { maximumFractionDigits: 2 })} {t.fuelUnit}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">{t.costPerUnit}</span>
                <span className="font-semibold text-gray-900 dark:text-white">{fmt(costPerUnit)}</span>
              </div>
              <hr className="border-gray-200 dark:border-gray-700" />
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">{t.totalCost}</span>
                <span className="text-3xl font-bold text-primary-600 dark:text-primary-400">{fmt(totalCost)}</span>
              </div>
            </div>
          </div>
        </div>
        <aside className="hidden lg:block" />
      </div>
    </div>
  );
}

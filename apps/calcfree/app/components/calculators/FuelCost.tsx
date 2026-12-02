'use client';

import { useState } from 'react';
import { type Locale, localeConfig } from '../../i18n/config';
import { type Dictionary } from '../../i18n/dictionaries';

// Default fuel prices (users can edit them). No free keyless API covers all markets, so these are
// maintained by hand — refresh a couple of times a year. Sources, checked 2026-12-02:
// - US: AAA national average regular, $3.75/gal (Nov 18, 2026) — https://gasprices.aaa.com/
// - BR: ANP Levantamento de Preços, média Brasil gasolina comum R$ 6,54/l (out/2026)
// - DE/FR/ES: EU Weekly Oil Bulletin, Euro-super 95 (week of Nov 16, 2026): DE €2.03, FR €2.05, ES €1.62
//   https://energy.ec.europa.eu/data-and-analysis/weekly-oil-bulletin_en
const DEFAULTS: Record<Locale, { distance: string; efficiency: string; price: string }> = {
  en: { distance: '300', efficiency: '25', price: '3.75' }, // miles, mpg, $/gal
  'pt-br': { distance: '500', efficiency: '12', price: '6.54' }, // km, km/l, R$/l
  es: { distance: '500', efficiency: '7', price: '1.62' }, // km, L/100 km, €/l
  de: { distance: '500', efficiency: '7', price: '2.03' },
  fr: { distance: '500', efficiency: '7', price: '2.05' },
};

export function FuelCost({ locale, t }: { locale: Locale; t: Dictionary['fuelCost'] }) {
  const cfg = localeConfig[locale];
  // Efficiency unit per market: US = miles per gallon, Brazil = km per liter, Europe = L/100 km.
  const mode: 'mpg' | 'kml' | 'l100' = locale === 'en' ? 'mpg' : locale === 'pt-br' ? 'kml' : 'l100';
  const def = DEFAULTS[locale];

  const [distance, setDistance] = useState(def.distance);
  const [efficiency, setEfficiency] = useState(def.efficiency);
  const [fuelPrice, setFuelPrice] = useState(def.price);

  const dist = Math.max(0, parseFloat(distance) || 0);
  const eff = Math.max(0, parseFloat(efficiency) || 0);
  const price = Math.max(0, parseFloat(fuelPrice) || 0);

  // mpg / km/l -> fuel = distance / efficiency; L/100km -> liters = distance * efficiency / 100
  const fuelNeeded = mode === 'l100'
    ? (dist * eff / 100)
    : (eff > 0 ? dist / eff : 0);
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

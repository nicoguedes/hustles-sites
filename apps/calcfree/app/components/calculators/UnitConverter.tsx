'use client';

import { useState } from 'react';
import { type Locale, localeConfig } from '../../i18n/config';
import { type Dictionary } from '../../i18n/dictionaries';

type Category = 'length' | 'weight' | 'temperature';

const conversions: Record<string, Record<string, { to: (v: number) => number }>> = {
  // length: base = meters
  km: { m: { to: (v) => v * 1000 } },
  m: { m: { to: (v) => v } },
  cm: { m: { to: (v) => v / 100 } },
  mm: { m: { to: (v) => v / 1000 } },
  mi: { m: { to: (v) => v * 1609.344 } },
  yd: { m: { to: (v) => v * 0.9144 } },
  ft: { m: { to: (v) => v * 0.3048 } },
  in: { m: { to: (v) => v * 0.0254 } },
  // weight: base = grams
  kg: { g: { to: (v) => v * 1000 } },
  g: { g: { to: (v) => v } },
  mg: { g: { to: (v) => v / 1000 } },
  lb: { g: { to: (v) => v * 453.592 } },
  oz: { g: { to: (v) => v * 28.3495 } },
  t: { g: { to: (v) => v * 1_000_000 } },
};

const fromBase: Record<string, (v: number) => number> = {
  km: (v) => v / 1000, m: (v) => v, cm: (v) => v * 100, mm: (v) => v * 1000,
  mi: (v) => v / 1609.344, yd: (v) => v / 0.9144, ft: (v) => v / 0.3048, in: (v) => v / 0.0254,
  kg: (v) => v / 1000, g: (v) => v, mg: (v) => v * 1000, lb: (v) => v / 453.592, oz: (v) => v / 28.3495, t: (v) => v / 1_000_000,
};

const lengthUnits = ['km', 'm', 'cm', 'mm', 'mi', 'yd', 'ft', 'in'];
const weightUnits = ['t', 'kg', 'g', 'mg', 'lb', 'oz'];

function convertTemp(value: number, from: string, to: string): number {
  if (from === to) return value;
  let celsius = value;
  if (from === 'F') celsius = (value - 32) * 5 / 9;
  else if (from === 'K') celsius = value - 273.15;

  if (to === 'C') return celsius;
  if (to === 'F') return celsius * 9 / 5 + 32;
  return celsius + 273.15; // K
}

export function UnitConverter({ locale, t }: { locale: Locale; t: Dictionary['unitConverter'] }) {
  const cfg = localeConfig[locale];
  const [category, setCategory] = useState<Category>('length');
  const [value, setValue] = useState('100');
  const [fromUnit, setFromUnit] = useState('cm');
  const [toUnit, setToUnit] = useState('in');

  const categories: { key: Category; label: string }[] = [
    { key: 'length', label: t.length },
    { key: 'weight', label: t.weight },
    { key: 'temperature', label: t.temperature },
  ];

  const units = category === 'length' ? lengthUnits : category === 'weight' ? weightUnits : ['C', 'F', 'K'];

  const handleCategoryChange = (cat: Category) => {
    setCategory(cat);
    if (cat === 'length') { setFromUnit('cm'); setToUnit('in'); }
    else if (cat === 'weight') { setFromUnit('kg'); setToUnit('lb'); }
    else { setFromUnit('C'); setToUnit('F'); }
    setValue('100');
  };

  const numValue = parseFloat(value) || 0;
  let result = 0;

  if (category === 'temperature') {
    result = convertTemp(numValue, fromUnit, toUnit);
  } else {
    const base = conversions[fromUnit]?.[category === 'length' ? 'm' : 'g']?.to(numValue) ?? 0;
    result = fromBase[toUnit]?.(base) ?? 0;
  }

  const swap = () => { setFromUnit(toUnit); setToUnit(fromUnit); };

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
            <div className="mb-6 flex gap-1 rounded-lg bg-gray-100 p-1 dark:bg-gray-700">
              {categories.map((cat) => (
                <button key={cat.key} onClick={() => handleCategoryChange(cat.key)} className={`flex-1 rounded-md px-3 py-2 text-sm font-medium transition-colors ${category === cat.key ? 'bg-white text-primary-600 shadow-sm dark:bg-gray-600 dark:text-primary-400' : 'text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white'}`}>
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="space-y-4">
              <div>
                <label htmlFor="unitValue" className="calc-label">{t.value}</label>
                <input id="unitValue" type="number" className="calc-input" value={value} onChange={(e) => setValue(e.target.value)} />
              </div>

              <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-3">
                <div>
                  <label htmlFor="fromUnit" className="calc-label">{t.from}</label>
                  <select id="fromUnit" className="calc-input" value={fromUnit} onChange={(e) => setFromUnit(e.target.value)}>
                    {units.map((u) => <option key={u} value={u}>{u}</option>)}
                  </select>
                </div>
                <button onClick={swap} className="mb-1 rounded-full p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-700 dark:hover:text-white" title={t.swap}>
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg>
                </button>
                <div>
                  <label htmlFor="toUnit" className="calc-label">{t.to}</label>
                  <select id="toUnit" className="calc-input" value={toUnit} onChange={(e) => setToUnit(e.target.value)}>
                    {units.map((u) => <option key={u} value={u}>{u}</option>)}
                  </select>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-lg bg-primary-50 p-6 text-center dark:bg-primary-900/20">
              <p className="text-sm text-gray-500 dark:text-gray-400">{t.result}</p>
              <p className="mt-1 text-3xl font-bold text-primary-600 dark:text-primary-400">
                {result.toLocaleString(cfg.currencyLocale, { maximumFractionDigits: 6 })} {toUnit}
              </p>
              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                {numValue.toLocaleString(cfg.currencyLocale, { maximumFractionDigits: 6 })} {fromUnit} = {result.toLocaleString(cfg.currencyLocale, { maximumFractionDigits: 6 })} {toUnit}
              </p>
            </div>
          </div>
        </div>
        <aside className="hidden lg:block" />
      </div>
    </div>
  );
}

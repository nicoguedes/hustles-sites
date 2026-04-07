'use client';

import { useState } from 'react';
import { type Locale, localeConfig } from '../../i18n/config';
import { type Dictionary } from '../../i18n/dictionaries';

// Static exchange rates (approximate, base: USD)
const rates: Record<string, number> = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
  JPY: 149.50,
  CHF: 0.88,
  CAD: 1.36,
  AUD: 1.53,
  BRL: 5.05,
  MXN: 17.15,
  CNY: 7.24,
  INR: 83.12,
  KRW: 1325.00,
  SEK: 10.42,
  NOK: 10.55,
  DKK: 6.88,
  PLN: 3.98,
  TRY: 30.25,
  ZAR: 18.65,
  ARS: 820.00,
  CLP: 920.00,
};

const currencyNames: Record<string, string> = {
  USD: 'US Dollar', EUR: 'Euro', GBP: 'British Pound', JPY: 'Japanese Yen',
  CHF: 'Swiss Franc', CAD: 'Canadian Dollar', AUD: 'Australian Dollar', BRL: 'Brazilian Real',
  MXN: 'Mexican Peso', CNY: 'Chinese Yuan', INR: 'Indian Rupee', KRW: 'South Korean Won',
  SEK: 'Swedish Krona', NOK: 'Norwegian Krone', DKK: 'Danish Krone', PLN: 'Polish Zloty',
  TRY: 'Turkish Lira', ZAR: 'South African Rand', ARS: 'Argentine Peso', CLP: 'Chilean Peso',
};

const currencies = Object.keys(rates);

export function CurrencyConverter({ locale, t }: { locale: Locale; t: Dictionary['currencyConverter'] }) {
  const cfg = localeConfig[locale];
  const [amount, setAmount] = useState('1000');
  const [fromCurrency, setFromCurrency] = useState(cfg.currency);
  const [toCurrency, setToCurrency] = useState(cfg.currency === 'USD' ? 'EUR' : 'USD');

  const numAmount = parseFloat(amount) || 0;
  const fromRate = rates[fromCurrency] || 1;
  const toRate = rates[toCurrency] || 1;
  const usdAmount = numAmount / fromRate;
  const result = usdAmount * toRate;
  const exchangeRate = toRate / fromRate;
  const inverseRate = fromRate / toRate;

  const swap = () => { setFromCurrency(toCurrency); setToCurrency(fromCurrency); };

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
            <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800 dark:border-amber-800 dark:bg-amber-900/20 dark:text-amber-200 mb-4">
              {t.disclaimer}
            </div>

            <div className="space-y-4">
              <div>
                <label htmlFor="amount" className="calc-label">{t.amount}</label>
                <input id="amount" type="number" className="calc-input" value={amount} onChange={(e) => setAmount(e.target.value)} min="0" step="0.01" />
              </div>

              <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-3">
                <div>
                  <label htmlFor="fromCurrency" className="calc-label">{t.from}</label>
                  <select id="fromCurrency" className="calc-input" value={fromCurrency} onChange={(e) => setFromCurrency(e.target.value)}>
                    {currencies.map((c) => <option key={c} value={c}>{c} - {currencyNames[c]}</option>)}
                  </select>
                </div>
                <button onClick={swap} className="mb-1 rounded-full p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-700 dark:hover:text-white" title={t.swap}>
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg>
                </button>
                <div>
                  <label htmlFor="toCurrency" className="calc-label">{t.to}</label>
                  <select id="toCurrency" className="calc-input" value={toCurrency} onChange={(e) => setToCurrency(e.target.value)}>
                    {currencies.map((c) => <option key={c} value={c}>{c} - {currencyNames[c]}</option>)}
                  </select>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-3 rounded-lg bg-primary-50 p-6 dark:bg-primary-900/20">
              <div className="text-center">
                <p className="text-sm text-gray-500 dark:text-gray-400">{t.result}</p>
                <p className="mt-1 text-3xl font-bold text-primary-600 dark:text-primary-400">
                  {new Intl.NumberFormat(cfg.currencyLocale, { style: 'currency', currency: toCurrency }).format(result)}
                </p>
              </div>
              <hr className="border-gray-200 dark:border-gray-700" />
              <div className="text-center text-sm text-gray-500 dark:text-gray-400">
                <p>1 {fromCurrency} = {exchangeRate.toLocaleString(cfg.currencyLocale, { maximumFractionDigits: 4 })} {toCurrency}</p>
                <p>1 {toCurrency} = {inverseRate.toLocaleString(cfg.currencyLocale, { maximumFractionDigits: 4 })} {fromCurrency}</p>
              </div>
            </div>
          </div>
        </div>
        <aside className="hidden lg:block" />
      </div>
    </div>
  );
}

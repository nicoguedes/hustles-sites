'use client';

import { useEffect, useState } from 'react';
import exchangeRates from '../../data/exchange-rates.json';
import { type Locale, localeConfig } from '../../i18n/config';
import { type Dictionary } from '../../i18n/dictionaries';

// Reference rates (base USD) generated at build time by scripts/fetch-exchange-rates.mjs
// (ECB via Frankfurter + open.er-api.com for ARS/CLP). Refreshed in the browser after mount.
const buildRates: Record<string, number> = exchangeRates.rates;
const LIVE_URL = 'https://open.er-api.com/v6/latest/USD'; // CORS-enabled, no key
const CACHE_KEY = 'calcfree-fx-v1';
const CACHE_TTL = 6 * 60 * 60 * 1000;

const currencyNames: Record<Locale, Record<string, string>> = {
  en: {
    USD: 'US Dollar', EUR: 'Euro', GBP: 'British Pound', JPY: 'Japanese Yen',
    CHF: 'Swiss Franc', CAD: 'Canadian Dollar', AUD: 'Australian Dollar', BRL: 'Brazilian Real',
    MXN: 'Mexican Peso', CNY: 'Chinese Yuan', INR: 'Indian Rupee', KRW: 'South Korean Won',
    SEK: 'Swedish Krona', NOK: 'Norwegian Krone', DKK: 'Danish Krone', PLN: 'Polish Zloty',
    TRY: 'Turkish Lira', ZAR: 'South African Rand', ARS: 'Argentine Peso', CLP: 'Chilean Peso',
  },
  'pt-br': {
    USD: 'Dólar americano', EUR: 'Euro', GBP: 'Libra esterlina', JPY: 'Iene japonês',
    CHF: 'Franco suíço', CAD: 'Dólar canadense', AUD: 'Dólar australiano', BRL: 'Real brasileiro',
    MXN: 'Peso mexicano', CNY: 'Yuan chinês', INR: 'Rupia indiana', KRW: 'Won sul-coreano',
    SEK: 'Coroa sueca', NOK: 'Coroa norueguesa', DKK: 'Coroa dinamarquesa', PLN: 'Zloty polonês',
    TRY: 'Lira turca', ZAR: 'Rand sul-africano', ARS: 'Peso argentino', CLP: 'Peso chileno',
  },
  es: {
    USD: 'Dólar estadounidense', EUR: 'Euro', GBP: 'Libra esterlina', JPY: 'Yen japonés',
    CHF: 'Franco suizo', CAD: 'Dólar canadiense', AUD: 'Dólar australiano', BRL: 'Real brasileño',
    MXN: 'Peso mexicano', CNY: 'Yuan chino', INR: 'Rupia india', KRW: 'Won surcoreano',
    SEK: 'Corona sueca', NOK: 'Corona noruega', DKK: 'Corona danesa', PLN: 'Esloti polaco',
    TRY: 'Lira turca', ZAR: 'Rand sudafricano', ARS: 'Peso argentino', CLP: 'Peso chileno',
  },
  de: {
    USD: 'US-Dollar', EUR: 'Euro', GBP: 'Britisches Pfund', JPY: 'Japanischer Yen',
    CHF: 'Schweizer Franken', CAD: 'Kanadischer Dollar', AUD: 'Australischer Dollar', BRL: 'Brasilianischer Real',
    MXN: 'Mexikanischer Peso', CNY: 'Chinesischer Yuan', INR: 'Indische Rupie', KRW: 'Südkoreanischer Won',
    SEK: 'Schwedische Krone', NOK: 'Norwegische Krone', DKK: 'Dänische Krone', PLN: 'Polnischer Złoty',
    TRY: 'Türkische Lira', ZAR: 'Südafrikanischer Rand', ARS: 'Argentinischer Peso', CLP: 'Chilenischer Peso',
  },
  fr: {
    USD: 'Dollar américain', EUR: 'Euro', GBP: 'Livre sterling', JPY: 'Yen japonais',
    CHF: 'Franc suisse', CAD: 'Dollar canadien', AUD: 'Dollar australien', BRL: 'Réal brésilien',
    MXN: 'Peso mexicain', CNY: 'Yuan chinois', INR: 'Roupie indienne', KRW: 'Won sud-coréen',
    SEK: 'Couronne suédoise', NOK: 'Couronne norvégienne', DKK: 'Couronne danoise', PLN: 'Złoty polonais',
    TRY: 'Livre turque', ZAR: 'Rand sud-africain', ARS: 'Peso argentin', CLP: 'Peso chilien',
  },
};

const ratesAsOfLabel: Record<Locale, string> = {
  en: 'Reference rates as of',
  'pt-br': 'Taxas de referência de',
  es: 'Tipos de referencia del',
  de: 'Referenzkurse vom',
  fr: 'Taux de référence du',
};

const currencies = Object.keys(buildRates);

export function CurrencyConverter({ locale, t }: { locale: Locale; t: Dictionary['currencyConverter'] }) {
  const cfg = localeConfig[locale];
  const [amount, setAmount] = useState('1000');
  const [fromCurrency, setFromCurrency] = useState(cfg.currency);
  const [toCurrency, setToCurrency] = useState(cfg.currency === 'USD' ? 'EUR' : 'USD');

  const [rates, setRates] = useState<Record<string, number>>(buildRates);
  const [ratesDate, setRatesDate] = useState<string>(exchangeRates.date ?? '');

  useEffect(() => {
    let cancelled = false;
    const apply = (r: Record<string, number>, d: string) => {
      // Only accept a payload that covers every offered currency.
      if (currencies.every((c) => typeof r[c] === 'number' && r[c] > 0)) {
        setRates(Object.fromEntries(currencies.map((c) => [c, r[c]])));
        if (d) setRatesDate(d);
      }
    };
    try {
      const cached = localStorage.getItem(CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Date.now() - parsed.ts < CACHE_TTL) { apply(parsed.rates, parsed.date); return; }
      }
    } catch { /* ignore */ }
    fetch(LIVE_URL, { signal: AbortSignal.timeout(5000) })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !data || data.result !== 'success') return;
        const d = data.time_last_update_unix ? new Date(data.time_last_update_unix * 1000).toISOString().slice(0, 10) : '';
        apply(data.rates, d);
        try { localStorage.setItem(CACHE_KEY, JSON.stringify({ rates: data.rates, date: d, ts: Date.now() })); } catch { /* ignore */ }
      })
      .catch(() => { /* keep build-time rates */ });
    return () => { cancelled = true; };
  }, []);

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
                    {currencies.map((c) => <option key={c} value={c}>{c} - {currencyNames[locale][c]}</option>)}
                  </select>
                </div>
                <button onClick={swap} className="mb-1 rounded-full p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-700 dark:hover:text-white" title={t.swap}>
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg>
                </button>
                <div>
                  <label htmlFor="toCurrency" className="calc-label">{t.to}</label>
                  <select id="toCurrency" className="calc-input" value={toCurrency} onChange={(e) => setToCurrency(e.target.value)}>
                    {currencies.map((c) => <option key={c} value={c}>{c} - {currencyNames[locale][c]}</option>)}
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
                {ratesDate && <p className="mb-1 text-xs">{ratesAsOfLabel[locale]} {new Intl.DateTimeFormat(cfg.currencyLocale, { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(ratesDate + 'T00:00:00Z'))}</p>}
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

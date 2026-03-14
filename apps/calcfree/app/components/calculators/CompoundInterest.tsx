'use client';

import { useState } from 'react';
import { MoneyInput } from '@hustles/ui';
import { type Locale, localeConfig } from '../../i18n/config';
import { type Dictionary } from '../../i18n/dictionaries';

function formatCurrency(value: number, locale: Locale): string {
  const cfg = localeConfig[locale];
  return new Intl.NumberFormat(cfg.currencyLocale, {
    style: 'currency',
    currency: cfg.currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function CompoundInterest({ locale, t }: { locale: Locale; t: Dictionary['compoundInterest'] }) {
  const [principal, setPrincipal] = useState(10000);
  const [monthly, setMonthly] = useState(500);
  const [rate, setRate] = useState<string>('7');
  const [years, setYears] = useState<string>('10');
  const cfg = localeConfig[locale];

  const p = principal;
  const m = monthly;
  const r = (parseFloat(rate) || 0) / 100 / 12;
  const n = (parseFloat(years) || 0) * 12;

  let futureValue = 0;
  const totalContributions = p + m * n;

  if (r > 0 && n > 0) {
    futureValue = p * Math.pow(1 + r, n) + m * ((Math.pow(1 + r, n) - 1) / r);
  } else if (n > 0) {
    futureValue = p + m * n;
  }

  const totalInterest = futureValue - totalContributions;
  const contributionPct = futureValue > 0 ? (totalContributions / futureValue) * 100 : 0;
  const interestPct = futureValue > 0 ? (totalInterest / futureValue) * 100 : 0;
  const url = `https://calcfree.org/${locale}/${locale === 'en' ? 'compound-interest' : locale === 'es' ? 'interes-compuesto' : locale === 'de' ? 'zinseszins' : 'interet-compose'}`;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: t.title,
            url,
            applicationCategory: 'FinanceApplication',
            operatingSystem: 'Any',
            inLanguage: cfg.lang,
            offers: { '@type': 'Offer', price: '0', priceCurrency: cfg.currency },
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: [
              {
                '@type': 'Question',
                name: 'What is compound interest?',
                acceptedAnswer: { '@type': 'Answer', text: 'Compound interest is the interest calculated on both the initial principal and the accumulated interest from previous periods. It makes your money grow faster over time compared to simple interest.' },
              },
              {
                '@type': 'Question',
                name: 'How is compound interest different from simple interest?',
                acceptedAnswer: { '@type': 'Answer', text: 'Simple interest is calculated only on the original principal, while compound interest is calculated on the principal plus any previously earned interest. Over time, compound interest results in significantly higher returns.' },
              },
              {
                '@type': 'Question',
                name: 'How often is compound interest calculated?',
                acceptedAnswer: { '@type': 'Answer', text: 'Compound interest can be calculated at different intervals: daily, monthly, quarterly, or annually. The more frequently interest is compounded, the faster your investment grows. This calculator uses monthly compounding.' },
              },
              {
                '@type': 'Question',
                name: 'What is the Rule of 72?',
                acceptedAnswer: { '@type': 'Answer', text: 'The Rule of 72 is a quick way to estimate how long it takes to double your money. Divide 72 by the annual interest rate to get the approximate number of years. For example, at 8% interest, your money doubles in about 9 years.' },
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
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="principal" className="calc-label">{t.initialInvestment}</label>
                <MoneyInput id="principal" className="calc-input" value={principal} onChange={setPrincipal} locale={cfg.currencyLocale} />
              </div>
              <div>
                <label htmlFor="monthly" className="calc-label">{t.monthlyContribution}</label>
                <MoneyInput id="monthly" className="calc-input" value={monthly} onChange={setMonthly} locale={cfg.currencyLocale} />
              </div>
              <div>
                <label htmlFor="rate" className="calc-label">{t.annualRate}</label>
                <input id="rate" type="number" className="calc-input" value={rate} onChange={(e) => setRate(e.target.value)} min="0" max="100" step="0.1" />
              </div>
              <div>
                <label htmlFor="years" className="calc-label">{t.timePeriod}</label>
                <input id="years" type="number" className="calc-input" value={years} onChange={(e) => setYears(e.target.value)} min="0" max="100" step="1" />
              </div>
            </div>
          </div>

          <div className="calc-card">
            <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">{t.results}</h2>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-lg bg-primary-50 p-4 dark:bg-primary-900/20">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{t.futureValue}</p>
                <p className="calc-result">{formatCurrency(futureValue, locale)}</p>
              </div>
              <div className="rounded-lg bg-green-50 p-4 dark:bg-green-900/20">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{t.totalContributions}</p>
                <p className="text-lg sm:text-xl font-bold text-green-600 dark:text-green-400">{formatCurrency(totalContributions, locale)}</p>
              </div>
              <div className="rounded-lg bg-amber-50 p-4 dark:bg-amber-900/20">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{t.totalInterest}</p>
                <p className="text-lg sm:text-xl font-bold text-amber-600 dark:text-amber-400">{formatCurrency(totalInterest, locale)}</p>
              </div>
            </div>

            {futureValue > 0 && (
              <div className="mt-6">
                <p className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">{t.breakdown}</p>
                <div className="flex h-8 overflow-hidden rounded-full">
                  <div className="flex items-center justify-center bg-green-500 text-xs font-medium text-white transition-all duration-500" style={{ width: `${contributionPct}%` }}>
                    {contributionPct > 15 && `${contributionPct.toFixed(0)}%`}
                  </div>
                  <div className="flex items-center justify-center bg-amber-500 text-xs font-medium text-white transition-all duration-500" style={{ width: `${interestPct}%` }}>
                    {interestPct > 15 && `${interestPct.toFixed(0)}%`}
                  </div>
                </div>
                <div className="mt-2 flex gap-4 text-xs text-gray-500 dark:text-gray-400">
                  <span className="flex items-center gap-1">
                    <span className="inline-block h-3 w-3 rounded-full bg-green-500"></span>
                    {t.contributions}
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="inline-block h-3 w-3 rounded-full bg-amber-500"></span>
                    {t.interest}
                  </span>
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

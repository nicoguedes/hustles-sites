'use client';

import { useState } from 'react';
import { AdPlaceholder } from '../../../components/AdPlaceholder';

function formatCurrency(value: number): string {
  return new Intl.NumberFormat('de-DE', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export default function ZinseszinsPage() {
  const [principal, setPrincipal] = useState<string>('10000');
  const [monthly, setMonthly] = useState<string>('500');
  const [rate, setRate] = useState<string>('7');
  const [years, setYears] = useState<string>('10');

  const p = parseFloat(principal) || 0;
  const m = parseFloat(monthly) || 0;
  const r = (parseFloat(rate) || 0) / 100 / 12;
  const n = (parseFloat(years) || 0) * 12;

  let futureValue = 0;
  const totalContributions = p + m * n;

  if (r > 0 && n > 0) {
    futureValue =
      p * Math.pow(1 + r, n) + m * ((Math.pow(1 + r, n) - 1) / r);
  } else if (n > 0) {
    futureValue = p + m * n;
  }

  const totalInterest = futureValue - totalContributions;
  const contributionPct = futureValue > 0 ? (totalContributions / futureValue) * 100 : 0;
  const interestPct = futureValue > 0 ? (totalInterest / futureValue) * 100 : 0;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Zinseszinsrechner',
            url: 'https://calcfree.org/de/rechner/zinseszins',
            applicationCategory: 'FinanceApplication',
            operatingSystem: 'Any',
            inLanguage: 'de',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
          }),
        }}
      />

      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Zinseszinsrechner
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Sehen Sie, wie Ihre Investitionen mit der Kraft des Zinseszinses über die Zeit wachsen.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
        <div className="space-y-8">
          {/* Eingaben */}
          <div className="calc-card">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="principal" className="calc-label">
                  Anfangskapital (&euro;)
                </label>
                <input
                  id="principal"
                  type="number"
                  className="calc-input"
                  value={principal}
                  onChange={(e) => setPrincipal(e.target.value)}
                  min="0"
                  step="100"
                />
              </div>
              <div>
                <label htmlFor="monthly" className="calc-label">
                  Monatliche Einzahlung (&euro;)
                </label>
                <input
                  id="monthly"
                  type="number"
                  className="calc-input"
                  value={monthly}
                  onChange={(e) => setMonthly(e.target.value)}
                  min="0"
                  step="50"
                />
              </div>
              <div>
                <label htmlFor="rate" className="calc-label">
                  Jährlicher Zinssatz (%)
                </label>
                <input
                  id="rate"
                  type="number"
                  className="calc-input"
                  value={rate}
                  onChange={(e) => setRate(e.target.value)}
                  min="0"
                  max="100"
                  step="0.1"
                />
              </div>
              <div>
                <label htmlFor="years" className="calc-label">
                  Zeitraum (Jahre)
                </label>
                <input
                  id="years"
                  type="number"
                  className="calc-input"
                  value={years}
                  onChange={(e) => setYears(e.target.value)}
                  min="0"
                  max="100"
                  step="1"
                />
              </div>
            </div>
          </div>

          {/* Ergebnisse */}
          <div className="calc-card">
            <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
              Ergebnisse
            </h2>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-lg bg-primary-50 p-4 dark:bg-primary-900/20">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  Endbetrag
                </p>
                <p className="calc-result">{formatCurrency(futureValue)}</p>
              </div>
              <div className="rounded-lg bg-green-50 p-4 dark:bg-green-900/20">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  Gesamteinzahlungen
                </p>
                <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                  {formatCurrency(totalContributions)}
                </p>
              </div>
              <div className="rounded-lg bg-amber-50 p-4 dark:bg-amber-900/20">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  Erwirtschaftete Zinsen
                </p>
                <p className="text-2xl font-bold text-amber-600 dark:text-amber-400">
                  {formatCurrency(totalInterest)}
                </p>
              </div>
            </div>

            {/* Visual bar */}
            {futureValue > 0 && (
              <div className="mt-6">
                <p className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                  Aufteilung
                </p>
                <div className="flex h-8 overflow-hidden rounded-full">
                  <div
                    className="flex items-center justify-center bg-green-500 text-xs font-medium text-white transition-all duration-500"
                    style={{ width: `${contributionPct}%` }}
                  >
                    {contributionPct > 15 && `${contributionPct.toFixed(0)}%`}
                  </div>
                  <div
                    className="flex items-center justify-center bg-amber-500 text-xs font-medium text-white transition-all duration-500"
                    style={{ width: `${interestPct}%` }}
                  >
                    {interestPct > 15 && `${interestPct.toFixed(0)}%`}
                  </div>
                </div>
                <div className="mt-2 flex gap-4 text-xs text-gray-500 dark:text-gray-400">
                  <span className="flex items-center gap-1">
                    <span className="inline-block h-3 w-3 rounded-full bg-green-500"></span>
                    Einzahlungen
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="inline-block h-3 w-3 rounded-full bg-amber-500"></span>
                    Zinsen
                  </span>
                </div>
              </div>
            )}
          </div>

          <AdPlaceholder format="rectangle" />

          {/* SEO Content */}
          <div className="calc-card prose prose-sm max-w-none dark:prose-invert">
            <h2>Was ist Zinseszins?</h2>
            <p>
              Zinseszins bedeutet, dass Sie nicht nur auf Ihr ursprüngliches Kapital Zinsen erhalten,
              sondern auch auf die bereits erwirtschafteten Zinsen. Dieser Effekt führt zu einem
              exponentiellen Wachstum Ihres Vermögens über die Zeit.
            </p>
            <h2>Wie funktioniert der Zinseszinsrechner?</h2>
            <p>
              Geben Sie Ihr Anfangskapital, die monatliche Einzahlung, den jährlichen Zinssatz und
              den gewünschten Zeitraum ein. Der Rechner zeigt Ihnen sofort den Endbetrag,
              die Gesamteinzahlungen und die erwirtschafteten Zinsen an.
            </p>
          </div>
        </div>

        {/* Sidebar ad */}
        <aside className="hidden lg:block">
          <AdPlaceholder format="sidebar" />
        </aside>
      </div>
    </div>
  );
}

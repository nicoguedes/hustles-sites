'use client';

import { useState, useMemo } from 'react';
import { AdPlaceholder } from '../../../components/AdPlaceholder';

function formatCurrency(value: number): string {
  return new Intl.NumberFormat('de-DE', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

interface AmortizationRow {
  month: number;
  payment: number;
  principal: number;
  interest: number;
  balance: number;
}

export default function HypothekenrechnerPage() {
  const [propertyPrice, setPropertyPrice] = useState<string>('350000');
  const [downPayment, setDownPayment] = useState<string>('70000');
  const [rate, setRate] = useState<string>('3.5');
  const [termYears, setTermYears] = useState<string>('25');
  const [showFullTable, setShowFullTable] = useState(false);

  const price = parseFloat(propertyPrice) || 0;
  const down = parseFloat(downPayment) || 0;
  const loanAmount = Math.max(0, price - down);
  const annualRate = parseFloat(rate) || 0;
  const monthlyRate = annualRate / 100 / 12;
  const totalMonths = (parseFloat(termYears) || 0) * 12;

  const monthlyPayment = useMemo(() => {
    if (loanAmount <= 0 || totalMonths <= 0) return 0;
    if (monthlyRate === 0) return loanAmount / totalMonths;
    return (
      (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) /
      (Math.pow(1 + monthlyRate, totalMonths) - 1)
    );
  }, [loanAmount, monthlyRate, totalMonths]);

  const totalPayment = monthlyPayment * totalMonths;
  const totalInterest = totalPayment - loanAmount;

  const amortization = useMemo(() => {
    const rows: AmortizationRow[] = [];
    let balance = loanAmount;
    for (let i = 1; i <= totalMonths && i <= 360; i++) {
      const interestPayment = balance * monthlyRate;
      const principalPayment = monthlyPayment - interestPayment;
      balance = Math.max(0, balance - principalPayment);
      rows.push({
        month: i,
        payment: monthlyPayment,
        principal: principalPayment,
        interest: interestPayment,
        balance,
      });
    }
    return rows;
  }, [loanAmount, monthlyRate, monthlyPayment, totalMonths]);

  const displayedRows = showFullTable ? amortization : amortization.slice(0, 12);

  const downPaymentPct = price > 0 ? (down / price) * 100 : 0;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Hypothekenrechner',
            url: 'https://calcfree.org/de/rechner/hypothek',
            applicationCategory: 'FinanceApplication',
            operatingSystem: 'Any',
            inLanguage: 'de',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
          }),
        }}
      />

      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Hypothekenrechner
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Berechnen Sie Ihre monatliche Rate, Gesamtzinsen und sehen Sie den Tilgungsplan für Ihre Baufinanzierung.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
        <div className="space-y-8">
          {/* Eingaben */}
          <div className="calc-card">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="propertyPrice" className="calc-label">
                  Immobilienpreis (&euro;)
                </label>
                <input
                  id="propertyPrice"
                  type="number"
                  className="calc-input"
                  value={propertyPrice}
                  onChange={(e) => setPropertyPrice(e.target.value)}
                  min="0"
                  step="5000"
                />
              </div>
              <div>
                <label htmlFor="downPayment" className="calc-label">
                  Eigenkapital (&euro;)
                  {price > 0 && (
                    <span className="ml-1 text-xs text-gray-400">
                      ({downPaymentPct.toFixed(1)}%)
                    </span>
                  )}
                </label>
                <input
                  id="downPayment"
                  type="number"
                  className="calc-input"
                  value={downPayment}
                  onChange={(e) => setDownPayment(e.target.value)}
                  min="0"
                  step="1000"
                />
              </div>
              <div>
                <label htmlFor="rate" className="calc-label">
                  Zinssatz (% p.a.)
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
                <label htmlFor="term" className="calc-label">
                  Laufzeit (Jahre)
                </label>
                <input
                  id="term"
                  type="number"
                  className="calc-input"
                  value={termYears}
                  onChange={(e) => setTermYears(e.target.value)}
                  min="1"
                  max="40"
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
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-lg bg-primary-50 p-4 dark:bg-primary-900/20">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  Monatliche Rate
                </p>
                <p className="calc-result text-xl">{formatCurrency(monthlyPayment)}</p>
              </div>
              <div className="rounded-lg bg-blue-50 p-4 dark:bg-blue-900/20">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  Darlehensbetrag
                </p>
                <p className="text-xl font-bold text-blue-600 dark:text-blue-400">
                  {formatCurrency(loanAmount)}
                </p>
              </div>
              <div className="rounded-lg bg-red-50 p-4 dark:bg-red-900/20">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  Gesamtzinsen
                </p>
                <p className="text-xl font-bold text-red-600 dark:text-red-400">
                  {formatCurrency(totalInterest)}
                </p>
              </div>
              <div className="rounded-lg bg-green-50 p-4 dark:bg-green-900/20">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  Gesamtkosten
                </p>
                <p className="text-xl font-bold text-green-600 dark:text-green-400">
                  {formatCurrency(totalPayment + down)}
                </p>
              </div>
            </div>
          </div>

          <AdPlaceholder format="banner" />

          {/* Tilgungsplan */}
          {amortization.length > 0 && (
            <div className="calc-card overflow-hidden">
              <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
                Tilgungsplan
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="px-3 py-2 font-medium text-gray-500 dark:text-gray-400">Monat</th>
                      <th className="px-3 py-2 font-medium text-gray-500 dark:text-gray-400">Rate</th>
                      <th className="px-3 py-2 font-medium text-gray-500 dark:text-gray-400">Tilgung</th>
                      <th className="px-3 py-2 font-medium text-gray-500 dark:text-gray-400">Zinsen</th>
                      <th className="px-3 py-2 font-medium text-gray-500 dark:text-gray-400">Restschuld</th>
                    </tr>
                  </thead>
                  <tbody>
                    {displayedRows.map((row) => (
                      <tr
                        key={row.month}
                        className="border-b border-gray-100 dark:border-gray-800"
                      >
                        <td className="px-3 py-2">{row.month}</td>
                        <td className="px-3 py-2">{formatCurrency(row.payment)}</td>
                        <td className="px-3 py-2 text-green-600 dark:text-green-400">
                          {formatCurrency(row.principal)}
                        </td>
                        <td className="px-3 py-2 text-red-500 dark:text-red-400">
                          {formatCurrency(row.interest)}
                        </td>
                        <td className="px-3 py-2">{formatCurrency(row.balance)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {amortization.length > 12 && (
                <button
                  onClick={() => setShowFullTable(!showFullTable)}
                  className="mt-4 text-sm font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300"
                >
                  {showFullTable
                    ? 'Weniger anzeigen'
                    : `Alle ${amortization.length} Monate anzeigen`}
                </button>
              )}
            </div>
          )}

          {/* SEO Content */}
          <div className="calc-card prose prose-sm max-w-none dark:prose-invert">
            <h2>Wie funktioniert der Hypothekenrechner?</h2>
            <p>
              Geben Sie den Immobilienpreis, Ihr Eigenkapital, den Zinssatz und die gewünschte
              Laufzeit ein. Der Rechner berechnet sofort Ihre monatliche Rate und zeigt Ihnen
              einen detaillierten Tilgungsplan.
            </p>
            <h2>Tipps zur Baufinanzierung</h2>
            <p>
              Experten empfehlen in der Regel ein Eigenkapital von mindestens 20% des
              Immobilienpreises. Je höher das Eigenkapital, desto niedriger sind die monatlichen
              Raten und die Gesamtzinsen über die Laufzeit.
            </p>
          </div>
        </div>

        <aside className="hidden lg:block">
          <AdPlaceholder format="sidebar" />
        </aside>
      </div>
    </div>
  );
}

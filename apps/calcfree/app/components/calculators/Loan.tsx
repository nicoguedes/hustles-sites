'use client';

import { useState, useMemo } from 'react';
import { MoneyInput } from '@hustles/ui';
import { type Locale, localeConfig } from '../../i18n/config';
import { type Dictionary } from '../../i18n/dictionaries';

function fmt(value: number, locale: Locale): string {
  const cfg = localeConfig[locale];
  return new Intl.NumberFormat(cfg.currencyLocale, { style: 'currency', currency: cfg.currency, minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value);
}

interface AmortizationRow { month: number; payment: number; principal: number; interest: number; balance: number; }

export function Loan({ locale, t }: { locale: Locale; t: Dictionary['loan'] }) {
  const [amount, setAmount] = useState(250000);
  const [rate, setRate] = useState<string>('6.5');
  const [termValue, setTermValue] = useState<string>('30');
  const [termUnit, setTermUnit] = useState<'years' | 'months'>('years');
  const [showFullTable, setShowFullTable] = useState(false);

  const loanAmount = amount;
  const annualRate = parseFloat(rate) || 0;
  const monthlyRate = annualRate / 100 / 12;
  const totalMonths = termUnit === 'years' ? (parseFloat(termValue) || 0) * 12 : parseFloat(termValue) || 0;

  const monthlyPayment = useMemo(() => {
    if (loanAmount <= 0 || totalMonths <= 0) return 0;
    if (monthlyRate === 0) return loanAmount / totalMonths;
    return (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) / (Math.pow(1 + monthlyRate, totalMonths) - 1);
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
      rows.push({ month: i, payment: monthlyPayment, principal: principalPayment, interest: interestPayment, balance });
    }
    return rows;
  }, [loanAmount, monthlyRate, monthlyPayment, totalMonths]);

  const displayedRows = showFullTable ? amortization : amortization.slice(0, 12);
  const cfg = localeConfig[locale];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebApplication', name: t.title, applicationCategory: 'FinanceApplication', operatingSystem: 'Any', inLanguage: cfg.lang, offers: { '@type': 'Offer', price: '0', priceCurrency: cfg.currency } }) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: [
              {
                '@type': 'Question',
                name: 'How is a monthly loan payment calculated?',
                acceptedAnswer: { '@type': 'Answer', text: 'Monthly loan payments are calculated using the amortization formula, which factors in the loan amount, interest rate, and loan term. The formula ensures equal monthly payments that cover both principal and interest over the life of the loan.' },
              },
              {
                '@type': 'Question',
                name: 'What is an amortization schedule?',
                acceptedAnswer: { '@type': 'Answer', text: 'An amortization schedule is a table showing each monthly payment broken down into principal and interest. Early payments are mostly interest, while later payments are mostly principal. This calculator generates a full amortization schedule for your loan.' },
              },
              {
                '@type': 'Question',
                name: 'How does the interest rate affect total loan cost?',
                acceptedAnswer: { '@type': 'Answer', text: 'Even small differences in interest rates can significantly impact the total cost of a loan. For example, on a 30-year $250,000 loan, a 1% higher rate can add over $50,000 in total interest paid over the life of the loan.' },
              },
              {
                '@type': 'Question',
                name: 'Should I choose a shorter or longer loan term?',
                acceptedAnswer: { '@type': 'Answer', text: 'Shorter loan terms have higher monthly payments but lower total interest costs. Longer terms have lower monthly payments but you pay more interest overall. Choose based on your monthly budget and how much total interest you are willing to pay.' },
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
              <div className="sm:col-span-2">
                <label htmlFor="amount" className="calc-label">{t.loanAmount}</label>
                <MoneyInput id="amount" className="calc-input" value={amount} onChange={setAmount} locale={localeConfig[locale].currencyLocale} />
              </div>
              <div>
                <label htmlFor="rate" className="calc-label">{t.annualRate}</label>
                <input id="rate" type="number" className="calc-input" value={rate} onChange={(e) => setRate(e.target.value)} min="0" max="100" step="0.1" />
              </div>
              <div>
                <label htmlFor="term" className="calc-label">{t.loanTerm}</label>
                <div className="flex gap-2">
                  <input id="term" type="number" className="calc-input flex-1" value={termValue} onChange={(e) => setTermValue(e.target.value)} min="1" step="1" />
                  <select value={termUnit} onChange={(e) => setTermUnit(e.target.value as 'years' | 'months')} className="calc-input w-28">
                    <option value="years">{t.years}</option>
                    <option value="months">{t.months}</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          <div className="calc-card">
            <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">{t.results}</h2>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-lg bg-primary-50 p-4 dark:bg-primary-900/20">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{t.monthlyPayment}</p>
                <p className="calc-result">{fmt(monthlyPayment, locale)}</p>
              </div>
              <div className="rounded-lg bg-green-50 p-4 dark:bg-green-900/20">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{t.totalPayment}</p>
                <p className="text-lg sm:text-xl font-bold text-green-600 dark:text-green-400">{fmt(totalPayment, locale)}</p>
              </div>
              <div className="rounded-lg bg-red-50 p-4 dark:bg-red-900/20">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{t.totalInterest}</p>
                <p className="text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">{fmt(totalInterest, locale)}</p>
              </div>
            </div>
          </div>

          {amortization.length > 0 && (
            <div className="calc-card overflow-hidden">
              <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">{t.amortizationSchedule}</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="px-3 py-2 font-medium text-gray-500 dark:text-gray-400">{t.month}</th>
                      <th className="px-3 py-2 font-medium text-gray-500 dark:text-gray-400">{t.payment}</th>
                      <th className="px-3 py-2 font-medium text-gray-500 dark:text-gray-400">{t.principal}</th>
                      <th className="px-3 py-2 font-medium text-gray-500 dark:text-gray-400">{t.totalInterest}</th>
                      <th className="px-3 py-2 font-medium text-gray-500 dark:text-gray-400">{t.balance}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {displayedRows.map((row) => (
                      <tr key={row.month} className="border-b border-gray-100 dark:border-gray-800">
                        <td className="px-3 py-2">{row.month}</td>
                        <td className="px-3 py-2">{fmt(row.payment, locale)}</td>
                        <td className="px-3 py-2 text-green-600 dark:text-green-400">{fmt(row.principal, locale)}</td>
                        <td className="px-3 py-2 text-red-500 dark:text-red-400">{fmt(row.interest, locale)}</td>
                        <td className="px-3 py-2">{fmt(row.balance, locale)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {amortization.length > 12 && (
                <button onClick={() => setShowFullTable(!showFullTable)} className="mt-4 text-sm font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300">
                  {showFullTable ? t.showLess : `${t.showAll} ${amortization.length} ${t.months.toLowerCase()}`}
                </button>
              )}
            </div>
          )}
        </div>
        <aside className="hidden lg:block" />
      </div>
    </div>
  );
}

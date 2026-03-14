'use client';

import { useState, useMemo } from 'react';
import { AdPlaceholder } from '../../components/AdPlaceholder';

function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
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

export default function LoanCalculatorPage() {
  const [amount, setAmount] = useState<string>('250000');
  const [rate, setRate] = useState<string>('6.5');
  const [termValue, setTermValue] = useState<string>('30');
  const [termUnit, setTermUnit] = useState<'years' | 'months'>('years');
  const [showFullTable, setShowFullTable] = useState(false);

  const loanAmount = parseFloat(amount) || 0;
  const annualRate = parseFloat(rate) || 0;
  const monthlyRate = annualRate / 100 / 12;
  const totalMonths =
    termUnit === 'years'
      ? (parseFloat(termValue) || 0) * 12
      : parseFloat(termValue) || 0;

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

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Loan Calculator',
            url: 'https://calcfree.org/calculators/loan',
            applicationCategory: 'FinanceApplication',
            operatingSystem: 'Any',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
          }),
        }}
      />

      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Loan Calculator
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Calculate your monthly payments, total interest, and view a full amortization schedule.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
        <div className="space-y-8">
          {/* Inputs */}
          <div className="calc-card">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="amount" className="calc-label">
                  Loan Amount ($)
                </label>
                <input
                  id="amount"
                  type="number"
                  className="calc-input"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  min="0"
                  step="1000"
                />
              </div>
              <div>
                <label htmlFor="rate" className="calc-label">
                  Annual Interest Rate (%)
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
                  Loan Term
                </label>
                <div className="flex gap-2">
                  <input
                    id="term"
                    type="number"
                    className="calc-input flex-1"
                    value={termValue}
                    onChange={(e) => setTermValue(e.target.value)}
                    min="1"
                    step="1"
                  />
                  <select
                    value={termUnit}
                    onChange={(e) =>
                      setTermUnit(e.target.value as 'years' | 'months')
                    }
                    className="calc-input w-28"
                  >
                    <option value="years">Years</option>
                    <option value="months">Months</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="calc-card">
            <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
              Results
            </h2>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-lg bg-primary-50 p-4 dark:bg-primary-900/20">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  Monthly Payment
                </p>
                <p className="calc-result">{formatCurrency(monthlyPayment)}</p>
              </div>
              <div className="rounded-lg bg-green-50 p-4 dark:bg-green-900/20">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  Total Payment
                </p>
                <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                  {formatCurrency(totalPayment)}
                </p>
              </div>
              <div className="rounded-lg bg-red-50 p-4 dark:bg-red-900/20">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  Total Interest
                </p>
                <p className="text-2xl font-bold text-red-600 dark:text-red-400">
                  {formatCurrency(totalInterest)}
                </p>
              </div>
            </div>
          </div>

          <AdPlaceholder format="banner" />

          {/* Amortization Table */}
          {amortization.length > 0 && (
            <div className="calc-card overflow-hidden">
              <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
                Amortization Schedule
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="px-3 py-2 font-medium text-gray-500 dark:text-gray-400">Month</th>
                      <th className="px-3 py-2 font-medium text-gray-500 dark:text-gray-400">Payment</th>
                      <th className="px-3 py-2 font-medium text-gray-500 dark:text-gray-400">Principal</th>
                      <th className="px-3 py-2 font-medium text-gray-500 dark:text-gray-400">Interest</th>
                      <th className="px-3 py-2 font-medium text-gray-500 dark:text-gray-400">Balance</th>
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
                    ? 'Show less'
                    : `Show all ${amortization.length} months`}
                </button>
              )}
            </div>
          )}
        </div>

        <aside className="hidden lg:block">
          <AdPlaceholder format="sidebar" />
        </aside>
      </div>
    </div>
  );
}

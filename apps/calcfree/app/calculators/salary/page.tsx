'use client';

import { useState, useMemo } from 'react';
import { AdPlaceholder } from '../../components/AdPlaceholder';

type SalaryField = 'hourly' | 'daily' | 'weekly' | 'biweekly' | 'monthly' | 'annual';

const fields: { key: SalaryField; label: string }[] = [
  { key: 'hourly', label: 'Hourly' },
  { key: 'daily', label: 'Daily' },
  { key: 'weekly', label: 'Weekly' },
  { key: 'biweekly', label: 'Biweekly' },
  { key: 'monthly', label: 'Monthly' },
  { key: 'annual', label: 'Annual' },
];

function formatMoney(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export default function SalaryCalculatorPage() {
  const [activeField, setActiveField] = useState<SalaryField>('annual');
  const [inputValue, setInputValue] = useState<string>('50000');
  const [hoursPerWeek, setHoursPerWeek] = useState<string>('40');
  const [weeksPerYear, setWeeksPerYear] = useState<string>('52');

  const hpw = parseFloat(hoursPerWeek) || 40;
  const wpy = parseFloat(weeksPerYear) || 52;
  const value = parseFloat(inputValue) || 0;

  const results = useMemo(() => {
    // Convert input to annual first
    let annual = 0;
    switch (activeField) {
      case 'hourly':
        annual = value * hpw * wpy;
        break;
      case 'daily':
        annual = value * (wpy * (hpw / (hpw > 0 ? hpw / 5 : 5)) * 5 / (hpw / (hpw / 5)));
        // simpler: daily * work days per year
        annual = value * (wpy * 5);
        break;
      case 'weekly':
        annual = value * wpy;
        break;
      case 'biweekly':
        annual = value * (wpy / 2);
        break;
      case 'monthly':
        annual = value * 12;
        break;
      case 'annual':
        annual = value;
        break;
    }

    const hourly = annual / (hpw * wpy);
    const daily = annual / (wpy * 5);
    const weekly = annual / wpy;
    const biweekly = annual / (wpy / 2);
    const monthly = annual / 12;

    return { hourly, daily, weekly, biweekly, monthly, annual };
  }, [activeField, value, hpw, wpy]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Salary Calculator',
            url: 'https://calcfree.org/calculators/salary',
            applicationCategory: 'FinanceApplication',
            operatingSystem: 'Any',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
          }),
        }}
      />

      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Salary Calculator
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Convert between hourly, daily, weekly, biweekly, monthly, and annual salary.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
        <div className="space-y-8">
          {/* Settings */}
          <div className="calc-card">
            <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
              Settings
            </h2>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="hpw" className="calc-label">
                  Hours per Week
                </label>
                <input
                  id="hpw"
                  type="number"
                  className="calc-input"
                  value={hoursPerWeek}
                  onChange={(e) => setHoursPerWeek(e.target.value)}
                  min="1"
                  max="168"
                  step="1"
                />
              </div>
              <div>
                <label htmlFor="wpy" className="calc-label">
                  Weeks per Year
                </label>
                <input
                  id="wpy"
                  type="number"
                  className="calc-input"
                  value={weeksPerYear}
                  onChange={(e) => setWeeksPerYear(e.target.value)}
                  min="1"
                  max="52"
                  step="1"
                />
              </div>
            </div>
          </div>

          {/* Input */}
          <div className="calc-card">
            <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
              Enter Your Salary
            </h2>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="salaryType" className="calc-label">
                  Pay Period
                </label>
                <select
                  id="salaryType"
                  className="calc-input"
                  value={activeField}
                  onChange={(e) => setActiveField(e.target.value as SalaryField)}
                >
                  {fields.map((f) => (
                    <option key={f.key} value={f.key}>
                      {f.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="salaryValue" className="calc-label">
                  Amount ($)
                </label>
                <input
                  id="salaryValue"
                  type="number"
                  className="calc-input"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  min="0"
                  step="1"
                />
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="calc-card">
            <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
              Salary Breakdown
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {fields.map((f) => (
                <div
                  key={f.key}
                  className={`rounded-lg p-4 ${
                    f.key === activeField
                      ? 'bg-primary-50 ring-2 ring-primary-500 dark:bg-primary-900/20'
                      : 'bg-gray-50 dark:bg-gray-700/50'
                  }`}
                >
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                    {f.label}
                  </p>
                  <p
                    className={`text-xl font-bold ${
                      f.key === activeField
                        ? 'text-primary-600 dark:text-primary-400'
                        : 'text-gray-900 dark:text-white'
                    }`}
                  >
                    {formatMoney(results[f.key])}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <AdPlaceholder format="rectangle" />
        </div>

        <aside className="hidden lg:block">
          <AdPlaceholder format="sidebar" />
        </aside>
      </div>
    </div>
  );
}

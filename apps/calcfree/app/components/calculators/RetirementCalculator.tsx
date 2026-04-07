'use client';

import { useState } from 'react';
import { type Locale, localeConfig } from '../../i18n/config';
import { type Dictionary } from '../../i18n/dictionaries';

export function RetirementCalculator({ locale, t }: { locale: Locale; t: Dictionary['retirementCalculator'] }) {
  const cfg = localeConfig[locale];
  const [currentSavings, setCurrentSavings] = useState('50000');
  const [monthlyContribution, setMonthlyContribution] = useState('500');
  const [yearsToRetirement, setYearsToRetirement] = useState('25');
  const [annualReturn, setAnnualReturn] = useState('7');
  const [inflationRate, setInflationRate] = useState('3');

  const savings = parseFloat(currentSavings) || 0;
  const monthly = parseFloat(monthlyContribution) || 0;
  const years = parseFloat(yearsToRetirement) || 0;
  const rate = (parseFloat(annualReturn) || 0) / 100;
  const inflation = (parseFloat(inflationRate) || 0) / 100;

  const monthlyRate = rate / 12;
  const totalMonths = years * 12;

  // Future value of current savings
  const fvSavings = savings * Math.pow(1 + monthlyRate, totalMonths);

  // Future value of monthly contributions (annuity)
  const fvContributions = monthlyRate > 0
    ? monthly * ((Math.pow(1 + monthlyRate, totalMonths) - 1) / monthlyRate)
    : monthly * totalMonths;

  const totalFutureValue = fvSavings + fvContributions;
  const totalContributed = savings + monthly * totalMonths;
  const totalInterest = totalFutureValue - totalContributed;

  // Inflation-adjusted (real) value
  const realValue = totalFutureValue / Math.pow(1 + inflation, years);

  // Monthly withdrawal estimate (4% rule)
  const monthlyWithdrawal = totalFutureValue * 0.04 / 12;
  const realMonthlyWithdrawal = realValue * 0.04 / 12;

  const fmt = (v: number) => new Intl.NumberFormat(cfg.currencyLocale, { style: 'currency', currency: cfg.currency, maximumFractionDigits: 0 }).format(v);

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
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="currentSavings" className="calc-label">{t.currentSavings}</label>
                <input id="currentSavings" type="number" className="calc-input" value={currentSavings} onChange={(e) => setCurrentSavings(e.target.value)} min="0" />
              </div>
              <div>
                <label htmlFor="monthlyContribution" className="calc-label">{t.monthlyContribution}</label>
                <input id="monthlyContribution" type="number" className="calc-input" value={monthlyContribution} onChange={(e) => setMonthlyContribution(e.target.value)} min="0" />
              </div>
              <div>
                <label htmlFor="yearsToRetirement" className="calc-label">{t.yearsToRetirement}</label>
                <input id="yearsToRetirement" type="number" className="calc-input" value={yearsToRetirement} onChange={(e) => setYearsToRetirement(e.target.value)} min="1" max="60" />
              </div>
              <div>
                <label htmlFor="annualReturn" className="calc-label">{t.annualReturn}</label>
                <input id="annualReturn" type="number" className="calc-input" value={annualReturn} onChange={(e) => setAnnualReturn(e.target.value)} min="0" max="30" step="0.1" />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="inflationRate" className="calc-label">{t.inflationRate}</label>
                <input id="inflationRate" type="number" className="calc-input" value={inflationRate} onChange={(e) => setInflationRate(e.target.value)} min="0" max="20" step="0.1" />
              </div>
            </div>

            <div className="mt-6 rounded-lg bg-primary-50 p-6 dark:bg-primary-900/20">
              <p className="text-sm text-gray-500 dark:text-gray-400">{t.projectedSavings}</p>
              <p className="mt-1 text-3xl font-bold text-primary-600 dark:text-primary-400">{fmt(totalFutureValue)}</p>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{t.inflationAdjusted}: {fmt(realValue)}</p>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-gray-200 p-4 dark:border-gray-700">
                <p className="text-sm text-gray-500 dark:text-gray-400">{t.totalContributed}</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">{fmt(totalContributed)}</p>
              </div>
              <div className="rounded-lg border border-gray-200 p-4 dark:border-gray-700">
                <p className="text-sm text-gray-500 dark:text-gray-400">{t.totalInterest}</p>
                <p className="text-xl font-bold text-green-600 dark:text-green-400">{fmt(totalInterest)}</p>
              </div>
              <div className="rounded-lg border border-gray-200 p-4 dark:border-gray-700">
                <p className="text-sm text-gray-500 dark:text-gray-400">{t.monthlyWithdrawal}</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">{fmt(monthlyWithdrawal)}</p>
              </div>
              <div className="rounded-lg border border-gray-200 p-4 dark:border-gray-700">
                <p className="text-sm text-gray-500 dark:text-gray-400">{t.realMonthlyWithdrawal}</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">{fmt(realMonthlyWithdrawal)}</p>
              </div>
            </div>

            <p className="mt-4 text-xs text-gray-400 dark:text-gray-500">{t.withdrawalNote}</p>
          </div>
        </div>
        <aside className="hidden lg:block" />
      </div>
    </div>
  );
}

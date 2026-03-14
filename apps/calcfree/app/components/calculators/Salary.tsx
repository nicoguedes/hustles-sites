'use client';

import { useState, useMemo } from 'react';
import { type Locale, localeConfig } from '../../i18n/config';
import { type Dictionary } from '../../i18n/dictionaries';

type SalaryField = 'hourly' | 'daily' | 'weekly' | 'biweekly' | 'monthly' | 'annual';

function fmt(value: number, locale: Locale): string {
  const cfg = localeConfig[locale];
  return new Intl.NumberFormat(cfg.currencyLocale, { style: 'currency', currency: cfg.currency, minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value);
}

export function Salary({ locale, t }: { locale: Locale; t: Dictionary['salary'] }) {
  const fields: { key: SalaryField; label: string }[] = [
    { key: 'hourly', label: t.hourly },
    { key: 'daily', label: t.daily },
    { key: 'weekly', label: t.weekly },
    { key: 'biweekly', label: t.biweekly },
    { key: 'monthly', label: t.monthly },
    { key: 'annual', label: t.annual },
  ];

  const [activeField, setActiveField] = useState<SalaryField>('annual');
  const [inputValue, setInputValue] = useState<string>('50000');
  const [hoursPerWeek, setHoursPerWeek] = useState<string>('40');
  const [weeksPerYear, setWeeksPerYear] = useState<string>('52');

  const hpw = parseFloat(hoursPerWeek) || 40;
  const wpy = parseFloat(weeksPerYear) || 52;
  const value = parseFloat(inputValue) || 0;
  const cfg = localeConfig[locale];

  const results = useMemo(() => {
    let annual = 0;
    switch (activeField) {
      case 'hourly': annual = value * hpw * wpy; break;
      case 'daily': annual = value * (wpy * 5); break;
      case 'weekly': annual = value * wpy; break;
      case 'biweekly': annual = value * (wpy / 2); break;
      case 'monthly': annual = value * 12; break;
      case 'annual': annual = value; break;
    }
    return {
      hourly: annual / (hpw * wpy),
      daily: annual / (wpy * 5),
      weekly: annual / wpy,
      biweekly: annual / (wpy / 2),
      monthly: annual / 12,
      annual,
    };
  }, [activeField, value, hpw, wpy]);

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
                name: 'How do I convert an annual salary to an hourly rate?',
                acceptedAnswer: { '@type': 'Answer', text: 'Divide your annual salary by the number of working weeks per year (typically 52), then divide by the number of hours you work per week (typically 40). For example, a $50,000 annual salary equals about $24.04 per hour.' },
              },
              {
                '@type': 'Question',
                name: 'How do I convert an hourly wage to annual salary?',
                acceptedAnswer: { '@type': 'Answer', text: 'Multiply your hourly rate by the number of hours you work per week, then multiply by the number of weeks you work per year. For example, $25/hour x 40 hours x 52 weeks = $52,000 per year.' },
              },
              {
                '@type': 'Question',
                name: 'What is a biweekly salary?',
                acceptedAnswer: { '@type': 'Answer', text: 'A biweekly salary is the amount you earn every two weeks. There are 26 biweekly pay periods in a year. To convert annual salary to biweekly, divide by 26. To convert biweekly to annual, multiply by 26.' },
              },
              {
                '@type': 'Question',
                name: 'How many working hours are in a year?',
                acceptedAnswer: { '@type': 'Answer', text: 'A standard work year has 2,080 hours (40 hours per week x 52 weeks). However, this does not account for holidays, vacation, or sick days. The actual number of working hours varies by country and employer.' },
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
            <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">{t.settings}</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="hpw" className="calc-label">{t.hoursPerWeek}</label>
                <input id="hpw" type="number" className="calc-input" value={hoursPerWeek} onChange={(e) => setHoursPerWeek(e.target.value)} min="1" max="168" step="1" />
              </div>
              <div>
                <label htmlFor="wpy" className="calc-label">{t.weeksPerYear}</label>
                <input id="wpy" type="number" className="calc-input" value={weeksPerYear} onChange={(e) => setWeeksPerYear(e.target.value)} min="1" max="52" step="1" />
              </div>
            </div>
          </div>

          <div className="calc-card">
            <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">{t.enterSalary}</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="salaryType" className="calc-label">{t.payPeriod}</label>
                <select id="salaryType" className="calc-input" value={activeField} onChange={(e) => setActiveField(e.target.value as SalaryField)}>
                  {fields.map((f) => (<option key={f.key} value={f.key}>{f.label}</option>))}
                </select>
              </div>
              <div>
                <label htmlFor="salaryValue" className="calc-label">{t.amount}</label>
                <input id="salaryValue" type="number" className="calc-input" value={inputValue} onChange={(e) => setInputValue(e.target.value)} min="0" step="1" />
              </div>
            </div>
          </div>

          <div className="calc-card">
            <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">{t.salaryBreakdown}</h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {fields.map((f) => (
                <div key={f.key} className={`rounded-lg p-4 ${f.key === activeField ? 'bg-primary-50 ring-2 ring-primary-500 dark:bg-primary-900/20' : 'bg-gray-50 dark:bg-gray-700/50'}`}>
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{f.label}</p>
                  <p className={`text-xl font-bold ${f.key === activeField ? 'text-primary-600 dark:text-primary-400' : 'text-gray-900 dark:text-white'}`}>{fmt(results[f.key], locale)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <aside className="hidden lg:block" />
      </div>
    </div>
  );
}

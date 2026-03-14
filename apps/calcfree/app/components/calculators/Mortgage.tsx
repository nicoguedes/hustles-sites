'use client';

import { useState } from 'react';
import { MoneyInput } from '@hustles/ui';
import { type Locale, localeConfig } from '../../i18n/config';
import { type Dictionary } from '../../i18n/dictionaries';

function fmt(value: number, locale: Locale): string {
  const cfg = localeConfig[locale];
  return new Intl.NumberFormat(cfg.currencyLocale, { style: 'currency', currency: cfg.currency, minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value);
}

interface AmortizationRow { mes: number; cuota: number; capital: number; intereses: number; saldoPendiente: number; }

function calcularHipoteca(precio: number, enganche: number, tasaAnual: number, plazoAnos: number) {
  const monto = precio - enganche;
  if (monto <= 0 || tasaAnual <= 0 || plazoAnos <= 0) return { monto: Math.max(monto, 0), cuota: 0, totalIntereses: 0, totalPagar: 0, amortizacion: [] as AmortizationRow[] };
  const tasaMensual = tasaAnual / 100 / 12;
  const plazoMeses = plazoAnos * 12;
  const cuota = (monto * tasaMensual * Math.pow(1 + tasaMensual, plazoMeses)) / (Math.pow(1 + tasaMensual, plazoMeses) - 1);
  const totalPagar = cuota * plazoMeses;
  const totalIntereses = totalPagar - monto;
  const amortizacion: AmortizationRow[] = [];
  let saldo = monto;
  for (let i = 1; i <= plazoMeses; i++) {
    const interesesMes = saldo * tasaMensual;
    const capitalMes = cuota - interesesMes;
    saldo -= capitalMes;
    amortizacion.push({ mes: i, cuota, capital: capitalMes, intereses: interesesMes, saldoPendiente: Math.max(saldo, 0) });
  }
  return { monto, cuota, totalIntereses, totalPagar, amortizacion };
}

export function Mortgage({ locale, t }: { locale: Locale; t: Dictionary['mortgage'] }) {
  const [precio, setPrecio] = useState('250000');
  const [enganche, setEnganche] = useState('50000');
  const [tasa, setTasa] = useState('3.5');
  const [plazo, setPlazo] = useState('25');
  const [tablaAbierta, setTablaAbierta] = useState(false);
  const cfg = localeConfig[locale];

  const precioNum = parseFloat(precio) || 0;
  const engancheNum = parseFloat(enganche) || 0;
  const tasaNum = parseFloat(tasa) || 0;
  const plazoNum = parseFloat(plazo) || 0;
  const resultado = calcularHipoteca(precioNum, engancheNum, tasaNum, plazoNum);
  const porcentajeEnganche = precioNum > 0 ? (engancheNum / precioNum) * 100 : 0;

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
                name: 'How much down payment do I need for a mortgage?',
                acceptedAnswer: { '@type': 'Answer', text: 'Down payment requirements vary by lender and loan type. Conventional loans typically require 5-20% down, while FHA loans may accept as low as 3.5%. A larger down payment reduces your monthly payment and may help you avoid private mortgage insurance (PMI).' },
              },
              {
                '@type': 'Question',
                name: 'What is included in a monthly mortgage payment?',
                acceptedAnswer: { '@type': 'Answer', text: 'A monthly mortgage payment typically includes principal (the loan amount), interest, property taxes, and homeowners insurance — often called PITI. This calculator focuses on principal and interest. Your actual payment may be higher when taxes and insurance are included.' },
              },
              {
                '@type': 'Question',
                name: 'How does the interest rate affect my mortgage?',
                acceptedAnswer: { '@type': 'Answer', text: 'The interest rate significantly impacts both your monthly payment and total cost. For example, on a $200,000 mortgage over 25 years, a 1% increase in the rate can add hundreds to your monthly payment and tens of thousands to the total interest paid.' },
              },
              {
                '@type': 'Question',
                name: 'Should I choose a 15-year or 30-year mortgage?',
                acceptedAnswer: { '@type': 'Answer', text: 'A 15-year mortgage has higher monthly payments but lower total interest and a faster payoff. A 30-year mortgage offers lower monthly payments but costs more in total interest. Choose based on your budget, financial goals, and how long you plan to stay in the home.' },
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
                <label htmlFor="precio" className="calc-label">{t.propertyPrice}</label>
                <input id="precio" type="number" className="calc-input" value={precio} onChange={(e) => setPrecio(e.target.value)} min="0" step="5000" />
              </div>
              <div>
                <label htmlFor="enganche" className="calc-label">{t.downPayment} <span className="ml-2 text-xs text-gray-400">({porcentajeEnganche.toFixed(1)}%)</span></label>
                <input id="enganche" type="number" className="calc-input" value={enganche} onChange={(e) => setEnganche(e.target.value)} min="0" step="1000" />
              </div>
              <div>
                <label htmlFor="tasa" className="calc-label">{t.annualRate}</label>
                <input id="tasa" type="number" className="calc-input" value={tasa} onChange={(e) => setTasa(e.target.value)} min="0" max="30" step="0.1" />
              </div>
              <div>
                <label htmlFor="plazo" className="calc-label">{t.termYears}</label>
                <input id="plazo" type="number" className="calc-input" value={plazo} onChange={(e) => setPlazo(e.target.value)} min="1" max="40" step="1" />
              </div>
            </div>
          </div>

          <div className="calc-card">
            <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">{t.results}</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-lg bg-primary-50 p-4 dark:bg-primary-900/20">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{t.monthlyPayment}</p>
                <p className="text-lg sm:text-xl font-bold text-primary-600 dark:text-primary-400">{fmt(resultado.cuota, locale)}</p>
              </div>
              <div className="rounded-lg bg-indigo-50 p-4 dark:bg-indigo-900/20">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{t.mortgageAmount}</p>
                <p className="text-lg sm:text-xl font-bold text-indigo-600 dark:text-indigo-400">{fmt(resultado.monto, locale)}</p>
              </div>
              <div className="rounded-lg bg-violet-50 p-4 dark:bg-violet-900/20">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{t.totalInterest}</p>
                <p className="text-lg sm:text-xl font-bold text-violet-600 dark:text-violet-400">{fmt(resultado.totalIntereses, locale)}</p>
              </div>
              <div className="rounded-lg bg-purple-50 p-4 dark:bg-purple-900/20">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{t.totalPayment}</p>
                <p className="text-lg sm:text-xl font-bold text-purple-600 dark:text-purple-400">{fmt(resultado.totalPagar, locale)}</p>
              </div>
            </div>

            {resultado.totalPagar > 0 && (
              <div className="mt-6">
                <div className="mb-2 flex justify-between text-sm text-gray-600 dark:text-gray-400">
                  <span>{t.capitalVsInterest}</span>
                  <span>{((resultado.totalIntereses / resultado.totalPagar) * 100).toFixed(1)}% {t.inInterest}</span>
                </div>
                <div className="flex h-4 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
                  <div className="bg-indigo-500 transition-all" style={{ width: `${(resultado.monto / resultado.totalPagar) * 100}%` }} />
                  <div className="bg-violet-500 transition-all" style={{ width: `${(resultado.totalIntereses / resultado.totalPagar) * 100}%` }} />
                </div>
                <div className="mt-2 flex gap-4 text-xs text-gray-500 dark:text-gray-400">
                  <span className="flex items-center gap-1"><span className="inline-block h-2 w-2 rounded-full bg-indigo-500" /> {t.capital}</span>
                  <span className="flex items-center gap-1"><span className="inline-block h-2 w-2 rounded-full bg-violet-500" /> {t.totalInterest}</span>
                </div>
              </div>
            )}
          </div>

          {resultado.amortizacion.length > 0 && (
            <div className="calc-card">
              <button onClick={() => setTablaAbierta(!tablaAbierta)} className="flex w-full items-center justify-between text-sm font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300">
                <span>{t.amortizationTable} ({resultado.amortizacion.length} {t.payments})</span>
                <svg className={`h-5 w-5 transition-transform ${tablaAbierta ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
              </button>
              {tablaAbierta && (
                <div className="mt-4 max-h-96 overflow-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="sticky top-0 bg-white dark:bg-gray-900">
                      <tr className="border-b border-gray-200 dark:border-gray-700">
                        <th className="pb-2 font-medium text-gray-500 dark:text-gray-400">{t.month}</th>
                        <th className="pb-2 font-medium text-gray-500 dark:text-gray-400">{t.monthlyPayment}</th>
                        <th className="pb-2 font-medium text-gray-500 dark:text-gray-400">{t.capital}</th>
                        <th className="pb-2 font-medium text-gray-500 dark:text-gray-400">{t.totalInterest}</th>
                        <th className="pb-2 text-right font-medium text-gray-500 dark:text-gray-400">{t.balance}</th>
                      </tr>
                    </thead>
                    <tbody className="text-gray-700 dark:text-gray-300">
                      {resultado.amortizacion.map((row) => (
                        <tr key={row.mes} className="border-b border-gray-100 dark:border-gray-800">
                          <td className="py-2">{row.mes}</td>
                          <td className="py-2">{fmt(row.cuota, locale)}</td>
                          <td className="py-2">{fmt(row.capital, locale)}</td>
                          <td className="py-2">{fmt(row.intereses, locale)}</td>
                          <td className="py-2 text-right">{fmt(row.saldoPendiente, locale)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </div>
        <aside className="hidden lg:block" />
      </div>
    </div>
  );
}

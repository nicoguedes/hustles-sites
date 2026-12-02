'use client';

import { useEffect, useState } from 'react';
import { type Locale, localeConfig } from '../../i18n/config';
import { type Dictionary } from '../../i18n/dictionaries';

export function DateDifference({ locale, t }: { locale: Locale; t: Dictionary['dateDifference'] }) {
  const cfg = localeConfig[locale];
  // Defaults: Jan 1 of the current year -> today. Set after mount so the static HTML (built on
  // another day) does not mismatch the client render.
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  useEffect(() => {
    const now = new Date();
    const pad = (n: number) => String(n).padStart(2, '0');
    setStartDate((v) => v || `${now.getFullYear()}-01-01`);
    setEndDate((v) => v || `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`);
  }, []);

  // Parse YYYY-MM-DD as local dates (avoids off-by-one-day results west of UTC).
  const parseLocal = (v: string) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return new Date(NaN);
    const [y, mo, d] = v.split('-').map(Number);
    return new Date(y, mo - 1, d);
  };
  const start = parseLocal(startDate);
  const end = parseLocal(endDate);
  const isValid = !isNaN(start.getTime()) && !isNaN(end.getTime());

  let totalDays = 0, totalWeeks = 0, totalMonths = 0, totalYears = 0;
  let remainderDays = 0, remainderWeeks = 0;
  let years = 0, months = 0, days = 0;

  if (isValid) {
    const diffMs = Math.abs(end.getTime() - start.getTime());
    totalDays = Math.round(diffMs / (1000 * 60 * 60 * 24)); // round: DST days are 23/25 h
    totalWeeks = Math.floor(totalDays / 7);
    remainderDays = totalDays % 7;

    const earlier = start <= end ? start : end;
    const later = start <= end ? end : start;

    let y = later.getFullYear() - earlier.getFullYear();
    let m = later.getMonth() - earlier.getMonth();
    let d = later.getDate() - earlier.getDate();

    if (d < 0) {
      m--;
      const prevMonth = new Date(later.getFullYear(), later.getMonth(), 0);
      d += prevMonth.getDate();
    }
    if (m < 0) {
      y--;
      m += 12;
    }

    years = y;
    months = m;
    days = d;
    totalMonths = y * 12 + m;
    totalYears = y;
  }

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
                <label htmlFor="startDate" className="calc-label">{t.startDate}</label>
                <input id="startDate" type="date" className="calc-input" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
              </div>
              <div>
                <label htmlFor="endDate" className="calc-label">{t.endDate}</label>
                <input id="endDate" type="date" className="calc-input" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
              </div>
            </div>

            {isValid && (
              <>
                <div className="mt-6 rounded-lg bg-primary-50 p-6 dark:bg-primary-900/20">
                  <p className="text-sm text-gray-500 dark:text-gray-400">{t.difference}</p>
                  <p className="mt-1 text-3xl font-bold text-primary-600 dark:text-primary-400">
                    {years > 0 && <>{years} {t.years}, </>}{months > 0 && <>{months} {t.months}, </>}{days} {t.days}
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
                  <div className="rounded-lg border border-gray-200 p-4 text-center dark:border-gray-700">
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{totalDays.toLocaleString(cfg.currencyLocale)}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{t.totalDays}</p>
                  </div>
                  <div className="rounded-lg border border-gray-200 p-4 text-center dark:border-gray-700">
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{totalWeeks.toLocaleString(cfg.currencyLocale)}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{t.totalWeeks}</p>
                  </div>
                  <div className="rounded-lg border border-gray-200 p-4 text-center dark:border-gray-700">
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{totalMonths.toLocaleString(cfg.currencyLocale)}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{t.totalMonths}</p>
                  </div>
                  <div className="rounded-lg border border-gray-200 p-4 text-center dark:border-gray-700">
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{totalWeeks} {t.weeksAnd} {remainderDays}d</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{t.weeksAndDays}</p>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
        <aside className="hidden lg:block" />
      </div>
    </div>
  );
}

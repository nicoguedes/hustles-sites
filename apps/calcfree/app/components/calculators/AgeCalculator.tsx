'use client';

import { useEffect, useState } from 'react';
import { type Locale, localeConfig } from '../../i18n/config';
import { type Dictionary } from '../../i18n/dictionaries';

export function AgeCalculator({ locale, t }: { locale: Locale; t: Dictionary['ageCalculator'] }) {
  const cfg = localeConfig[locale];
  // "Today" is only known in the browser: computing it during render made the statically
  // exported HTML (build date) differ from the client render (hydration mismatch).
  const [today, setToday] = useState<Date | null>(null);
  useEffect(() => {
    const now = new Date();
    setToday(new Date(now.getFullYear(), now.getMonth(), now.getDate()));
  }, []);
  const [birthDate, setBirthDate] = useState('1990-01-15');

  // Parse YYYY-MM-DD as a LOCAL date (new Date('YYYY-MM-DD') is UTC midnight, which is the
  // previous day in negative-offset time zones such as the Americas).
  const [by, bm, bd] = birthDate.split('-').map(Number);
  const birth = new Date(by, (bm || 1) - 1, bd || 1);
  const isValid = !!today && /^\d{4}-\d{2}-\d{2}$/.test(birthDate) && !isNaN(birth.getTime()) && birth <= today;

  let years = 0, months = 0, days = 0;
  let totalDays = 0, totalWeeks = 0, totalMonths = 0;
  let nextBirthdayDays = 0;

  if (isValid && today) {
    let y = today.getFullYear() - birth.getFullYear();
    let m = today.getMonth() - birth.getMonth();
    let d = today.getDate() - birth.getDate();

    if (d < 0) {
      m--;
      const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
      d += prevMonth.getDate();
    }
    if (m < 0) {
      y--;
      m += 12;
    }

    years = y;
    months = m;
    days = d;

    totalDays = Math.round((today.getTime() - birth.getTime()) / (1000 * 60 * 60 * 24));
    totalWeeks = Math.floor(totalDays / 7);
    totalMonths = years * 12 + months;

    const nextBirthday = new Date(today.getFullYear(), birth.getMonth(), birth.getDate());
    if (nextBirthday <= today) {
      nextBirthday.setFullYear(nextBirthday.getFullYear() + 1);
    }
    nextBirthdayDays = Math.round((nextBirthday.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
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
            <div>
              <label htmlFor="birthDate" className="calc-label">{t.birthDate}</label>
              <input id="birthDate" type="date" className="calc-input" value={birthDate} onChange={(e) => setBirthDate(e.target.value)} max={today ? `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}` : undefined} />
            </div>

            {isValid && (
              <>
                <div className="mt-6 rounded-lg bg-primary-50 p-6 dark:bg-primary-900/20">
                  <p className="text-sm text-gray-500 dark:text-gray-400">{t.yourAge}</p>
                  <p className="mt-1 text-3xl font-bold text-primary-600 dark:text-primary-400">
                    {years} {t.years}, {months} {t.months}, {days} {t.days}
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
                  <div className="rounded-lg border border-gray-200 p-4 text-center dark:border-gray-700">
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{totalMonths.toLocaleString(cfg.currencyLocale)}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{t.totalMonths}</p>
                  </div>
                  <div className="rounded-lg border border-gray-200 p-4 text-center dark:border-gray-700">
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{totalWeeks.toLocaleString(cfg.currencyLocale)}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{t.totalWeeks}</p>
                  </div>
                  <div className="rounded-lg border border-gray-200 p-4 text-center dark:border-gray-700">
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{totalDays.toLocaleString(cfg.currencyLocale)}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{t.totalDays}</p>
                  </div>
                  <div className="rounded-lg border border-gray-200 p-4 text-center dark:border-gray-700">
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{nextBirthdayDays}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{t.nextBirthday}</p>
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

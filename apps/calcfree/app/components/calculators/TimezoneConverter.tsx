'use client';

import { useEffect, useState } from 'react';
import { type Locale, localeConfig } from '../../i18n/config';
import { type Dictionary } from '../../i18n/dictionaries';

const timezones = [
  { id: 'America/New_York', label: 'New York (EST/EDT)', offset: -5 },
  { id: 'America/Chicago', label: 'Chicago (CST/CDT)', offset: -6 },
  { id: 'America/Denver', label: 'Denver (MST/MDT)', offset: -7 },
  { id: 'America/Los_Angeles', label: 'Los Angeles (PST/PDT)', offset: -8 },
  { id: 'America/Sao_Paulo', label: 'São Paulo / Brasília (BRT)', offset: -3 },
  { id: 'America/Manaus', label: 'Manaus (AMT)', offset: -4 },
  { id: 'America/Mexico_City', label: 'Mexico City (CST)', offset: -6 },
  { id: 'America/Buenos_Aires', label: 'Buenos Aires (ART)', offset: -3 },
  { id: 'Europe/London', label: 'London (GMT/BST)', offset: 0 },
  { id: 'Europe/Lisbon', label: 'Lisboa (WET/WEST)', offset: 0 },
  { id: 'Europe/Paris', label: 'Paris (CET/CEST)', offset: 1 },
  { id: 'Europe/Berlin', label: 'Berlin (CET/CEST)', offset: 1 },
  { id: 'Europe/Madrid', label: 'Madrid (CET/CEST)', offset: 1 },
  { id: 'Europe/Moscow', label: 'Moscow (MSK)', offset: 3 },
  { id: 'Asia/Dubai', label: 'Dubai (GST)', offset: 4 },
  { id: 'Asia/Kolkata', label: 'Mumbai (IST)', offset: 5.5 },
  { id: 'Asia/Shanghai', label: 'Shanghai (CST)', offset: 8 },
  { id: 'Asia/Tokyo', label: 'Tokyo (JST)', offset: 9 },
  { id: 'Asia/Seoul', label: 'Seoul (KST)', offset: 9 },
  { id: 'Australia/Sydney', label: 'Sydney (AEST/AEDT)', offset: 10 },
  { id: 'Pacific/Auckland', label: 'Auckland (NZST)', offset: 12 },
  { id: 'UTC', label: 'UTC', offset: 0 },
];

/**
 * UTC offset (in minutes) of an IANA time zone at a given instant, DST included.
 * The static `offset` values above are only labels; using them ignored daylight saving time
 * (e.g. New York is UTC-4, not UTC-5, in summer).
 */
function tzOffsetMinutes(timeZone: string, instant: number): number {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit',
  }).formatToParts(new Date(instant));
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value);
  const asUTC = Date.UTC(get('year'), get('month') - 1, get('day'), get('hour') % 24, get('minute'), get('second'));
  return Math.round((asUTC - Math.floor(instant / 1000) * 1000) / 60000);
}

/** Converts a wall-clock time in `timeZone` to a UTC timestamp. */
function zonedTimeToUtc(y: number, mo: number, d: number, h: number, mi: number, timeZone: string): number {
  const guess = Date.UTC(y, mo - 1, d, h, mi);
  let utc = guess - tzOffsetMinutes(timeZone, guess) * 60000;
  // Second pass handles instants near a DST transition.
  utc = guess - tzOffsetMinutes(timeZone, utc) * 60000;
  return utc;
}

function formatTime(date: Date, timezone: string, locale: string): string {
  try {
    return new Intl.DateTimeFormat(locale, {
      timeZone: timezone,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(date);
  } catch {
    return '--:--:--';
  }
}

export function TimezoneConverter({ locale, t }: { locale: Locale; t: Dictionary['timezoneConverter'] }) {
  const cfg = localeConfig[locale];
  const [fromTz, setFromTz] = useState('America/New_York');
  const [toTz, setToTz] = useState('Europe/London');
  const [hours, setHours] = useState('14');
  const [minutes, setMinutes] = useState('30');
  // Today's date is set after mount (render-time `new Date()` caused a hydration mismatch).
  const [dateStr, setDateStr] = useState('');
  useEffect(() => {
    const now = new Date();
    setDateStr((v) => v || `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`);
  }, []);

  const fromZone = timezones.find((tz) => tz.id === fromTz);
  const toZone = timezones.find((tz) => tz.id === toTz);

  const h = Math.min(23, Math.max(0, parseInt(hours) || 0));
  const m = Math.min(59, Math.max(0, parseInt(minutes) || 0));

  let convertedTime = '';
  let convertedDate = '';
  let diffHours = 0;

  const dateMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr);
  if (fromZone && toZone && dateMatch) {
    const utcMs = zonedTimeToUtc(Number(dateMatch[1]), Number(dateMatch[2]), Number(dateMatch[3]), h, m, fromTz);
    const utcDate = new Date(utcMs);
    diffHours = (tzOffsetMinutes(toTz, utcMs) - tzOffsetMinutes(fromTz, utcMs)) / 60;

    try {
      convertedTime = new Intl.DateTimeFormat(cfg.currencyLocale, {
        timeZone: toTz,
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }).format(utcDate);

      convertedDate = new Intl.DateTimeFormat(cfg.currencyLocale, {
        timeZone: toTz,
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }).format(utcDate);
    } catch {
      convertedTime = '--:--';
      convertedDate = '';
    }
  }

  const swap = () => { setFromTz(toTz); setToTz(fromTz); };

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
            <div className="space-y-4">
              <div>
                <label htmlFor="date" className="calc-label">{t.date}</label>
                <input id="date" type="date" className="calc-input" value={dateStr} onChange={(e) => setDateStr(e.target.value)} />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="hours" className="calc-label">{t.hour}</label>
                  <input id="hours" type="number" className="calc-input" value={hours} onChange={(e) => setHours(e.target.value)} min="0" max="23" />
                </div>
                <div>
                  <label htmlFor="minutes" className="calc-label">{t.minute}</label>
                  <input id="minutes" type="number" className="calc-input" value={minutes} onChange={(e) => setMinutes(e.target.value)} min="0" max="59" />
                </div>
              </div>

              <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-3">
                <div>
                  <label htmlFor="fromTz" className="calc-label">{t.from}</label>
                  <select id="fromTz" className="calc-input" value={fromTz} onChange={(e) => setFromTz(e.target.value)}>
                    {timezones.map((tz) => <option key={tz.id} value={tz.id}>{tz.label}</option>)}
                  </select>
                </div>
                <button onClick={swap} className="mb-1 rounded-full p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-700 dark:hover:text-white" title={t.swap}>
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg>
                </button>
                <div>
                  <label htmlFor="toTz" className="calc-label">{t.to}</label>
                  <select id="toTz" className="calc-input" value={toTz} onChange={(e) => setToTz(e.target.value)}>
                    {timezones.map((tz) => <option key={tz.id} value={tz.id}>{tz.label}</option>)}
                  </select>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-lg bg-primary-50 p-6 text-center dark:bg-primary-900/20">
              <p className="text-sm text-gray-500 dark:text-gray-400">{t.convertedTime}</p>
              <p className="mt-1 text-4xl font-bold text-primary-600 dark:text-primary-400">{convertedTime}</p>
              {convertedDate && <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{convertedDate}</p>}
              <p className="mt-3 text-xs text-gray-400 dark:text-gray-500">
                {t.timeDifference}: {diffHours >= 0 ? '+' : ''}{diffHours}h
              </p>
            </div>
          </div>
        </div>
        <aside className="hidden lg:block" />
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import { type Locale, localeConfig } from '../../i18n/config';
import { type Dictionary } from '../../i18n/dictionaries';

const timezones = [
  { id: 'America/New_York', label: 'New York (EST/EDT)', offset: -5 },
  { id: 'America/Chicago', label: 'Chicago (CST/CDT)', offset: -6 },
  { id: 'America/Denver', label: 'Denver (MST/MDT)', offset: -7 },
  { id: 'America/Los_Angeles', label: 'Los Angeles (PST/PDT)', offset: -8 },
  { id: 'America/Sao_Paulo', label: 'Sao Paulo (BRT)', offset: -3 },
  { id: 'America/Mexico_City', label: 'Mexico City (CST)', offset: -6 },
  { id: 'America/Buenos_Aires', label: 'Buenos Aires (ART)', offset: -3 },
  { id: 'Europe/London', label: 'London (GMT/BST)', offset: 0 },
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
  const [dateStr, setDateStr] = useState(new Date().toISOString().split('T')[0]);

  const fromZone = timezones.find((tz) => tz.id === fromTz);
  const toZone = timezones.find((tz) => tz.id === toTz);

  const h = parseInt(hours) || 0;
  const m = parseInt(minutes) || 0;

  // Build a date in the source timezone and convert to target
  let convertedTime = '';
  let convertedDate = '';
  let diffHours = 0;

  if (fromZone && toZone) {
    diffHours = toZone.offset - fromZone.offset;

    // Create a reference date and use Intl to do the real conversion
    const refDate = new Date(`${dateStr}T${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:00`);

    // Get the local offset and source offset to compute the UTC time
    const localOffsetMin = refDate.getTimezoneOffset();
    const sourceOffsetMin = fromZone.offset * 60;
    const utcTime = new Date(refDate.getTime() + (localOffsetMin + sourceOffsetMin) * 60 * 1000 * -1);
    // Adjust: we want UTC = refDate - sourceOffset
    const utcMs = refDate.getTime() - sourceOffsetMin * 60 * 1000 + localOffsetMin * 60 * 1000;
    const utcDate = new Date(utcMs);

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

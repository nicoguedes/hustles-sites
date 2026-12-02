'use client';

import { useState } from 'react';
import { type Locale, localeConfig } from '../../i18n/config';
import { type Dictionary } from '../../i18n/dictionaries';

type Gender = 'male' | 'female';
type ActivityLevel = 'sedentary' | 'light' | 'moderate' | 'active' | 'veryActive';

const activityMultipliers: Record<ActivityLevel, number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  veryActive: 1.9,
};

export function CalorieCalculator({ locale, t }: { locale: Locale; t: Dictionary['calorieCalculator'] }) {
  const cfg = localeConfig[locale];
  const [gender, setGender] = useState<Gender>('male');
  const [age, setAge] = useState('30');
  const [weight, setWeight] = useState('75');
  const [height, setHeight] = useState('175');
  const [activity, setActivity] = useState<ActivityLevel>('moderate');

  const ageNum = parseFloat(age) || 0;
  const weightNum = parseFloat(weight) || 0;
  const heightNum = parseFloat(height) || 0;

  // Mifflin-St Jeor equation
  // Only meaningful with positive inputs; clamp so empty/edge inputs never show negative calories.
  const hasInputs = ageNum > 0 && weightNum > 0 && heightNum > 0;
  const bmr = !hasInputs ? 0 : Math.max(0, gender === 'male'
    ? 10 * weightNum + 6.25 * heightNum - 5 * ageNum + 5
    : 10 * weightNum + 6.25 * heightNum - 5 * ageNum - 161);

  const tdee = bmr * activityMultipliers[activity];
  const loseSlow = Math.max(0, tdee - 250);
  const loseFast = Math.max(0, tdee - 500);
  const gainSlow = tdee + 250;
  const gainFast = tdee + 500;

  const activityOptions: { key: ActivityLevel; label: string }[] = [
    { key: 'sedentary', label: t.sedentary },
    { key: 'light', label: t.light },
    { key: 'moderate', label: t.moderate },
    { key: 'active', label: t.active },
    { key: 'veryActive', label: t.veryActive },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebApplication', name: t.title, applicationCategory: 'HealthApplication', operatingSystem: 'Any', inLanguage: cfg.lang, offers: { '@type': 'Offer', price: '0', priceCurrency: cfg.currency } }) }} />

      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{t.title}</h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">{t.subtitle}</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
        <div className="space-y-8">
          <div className="calc-card">
            <div className="space-y-4">
              <div>
                <label className="calc-label">{t.gender}</label>
                <div className="flex gap-2">
                  <button onClick={() => setGender('male')} className={`flex-1 rounded-md px-4 py-2 text-sm font-medium transition-colors ${gender === 'male' ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600'}`}>
                    {t.male}
                  </button>
                  <button onClick={() => setGender('female')} className={`flex-1 rounded-md px-4 py-2 text-sm font-medium transition-colors ${gender === 'female' ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600'}`}>
                    {t.female}
                  </button>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label htmlFor="age" className="calc-label">{t.age}</label>
                  <input id="age" type="number" className="calc-input" value={age} onChange={(e) => setAge(e.target.value)} min="1" max="120" />
                </div>
                <div>
                  <label htmlFor="weight" className="calc-label">{t.weight}</label>
                  <input id="weight" type="number" className="calc-input" value={weight} onChange={(e) => setWeight(e.target.value)} min="1" />
                </div>
                <div>
                  <label htmlFor="height" className="calc-label">{t.height}</label>
                  <input id="height" type="number" className="calc-input" value={height} onChange={(e) => setHeight(e.target.value)} min="1" />
                </div>
              </div>

              <div>
                <label htmlFor="activity" className="calc-label">{t.activityLevel}</label>
                <select id="activity" className="calc-input" value={activity} onChange={(e) => setActivity(e.target.value as ActivityLevel)}>
                  {activityOptions.map((opt) => (
                    <option key={opt.key} value={opt.key}>{opt.label}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-6 rounded-lg bg-primary-50 p-6 dark:bg-primary-900/20">
              <div className="text-center">
                <p className="text-sm text-gray-500 dark:text-gray-400">{t.dailyCalories}</p>
                <p className="mt-1 text-4xl font-bold text-primary-600 dark:text-primary-400">{Math.round(tdee).toLocaleString(cfg.currencyLocale)}</p>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{t.kcalPerDay}</p>
              </div>
              <div className="mt-2 text-center">
                <p className="text-xs text-gray-400 dark:text-gray-500">{t.bmrLabel}: {Math.round(bmr).toLocaleString(cfg.currencyLocale)} kcal</p>
              </div>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-gray-200 p-4 dark:border-gray-700">
                <p className="text-sm font-medium text-red-600 dark:text-red-400">{t.loseFast}</p>
                <p className="text-lg font-bold text-gray-900 dark:text-white">{Math.round(loseFast).toLocaleString(cfg.currencyLocale)} kcal</p>
              </div>
              <div className="rounded-lg border border-gray-200 p-4 dark:border-gray-700">
                <p className="text-sm font-medium text-orange-600 dark:text-orange-400">{t.loseSlow}</p>
                <p className="text-lg font-bold text-gray-900 dark:text-white">{Math.round(loseSlow).toLocaleString(cfg.currencyLocale)} kcal</p>
              </div>
              <div className="rounded-lg border border-gray-200 p-4 dark:border-gray-700">
                <p className="text-sm font-medium text-blue-600 dark:text-blue-400">{t.gainSlow}</p>
                <p className="text-lg font-bold text-gray-900 dark:text-white">{Math.round(gainSlow).toLocaleString(cfg.currencyLocale)} kcal</p>
              </div>
              <div className="rounded-lg border border-gray-200 p-4 dark:border-gray-700">
                <p className="text-sm font-medium text-green-600 dark:text-green-400">{t.gainFast}</p>
                <p className="text-lg font-bold text-gray-900 dark:text-white">{Math.round(gainFast).toLocaleString(cfg.currencyLocale)} kcal</p>
              </div>
            </div>

            <p className="mt-4 text-xs text-gray-400 dark:text-gray-500">{t.disclaimer}</p>
          </div>
        </div>
        <aside className="hidden lg:block" />
      </div>
    </div>
  );
}

'use client';

import { useState, useMemo } from 'react';
import { AdPlaceholder } from '../../components/AdPlaceholder';

type WeightUnit = 'kg' | 'lbs';
type HeightUnit = 'cm' | 'ftin';

interface BmiCategory {
  label: string;
  min: number;
  max: number;
  color: string;
  bgColor: string;
  textColor: string;
}

const categories: BmiCategory[] = [
  { label: 'Underweight', min: 0, max: 18.5, color: 'bg-blue-500', bgColor: 'bg-blue-50 dark:bg-blue-900/20', textColor: 'text-blue-600 dark:text-blue-400' },
  { label: 'Normal', min: 18.5, max: 25, color: 'bg-green-500', bgColor: 'bg-green-50 dark:bg-green-900/20', textColor: 'text-green-600 dark:text-green-400' },
  { label: 'Overweight', min: 25, max: 30, color: 'bg-yellow-500', bgColor: 'bg-yellow-50 dark:bg-yellow-900/20', textColor: 'text-yellow-600 dark:text-yellow-400' },
  { label: 'Obese', min: 30, max: 100, color: 'bg-red-500', bgColor: 'bg-red-50 dark:bg-red-900/20', textColor: 'text-red-600 dark:text-red-400' },
];

function getCategory(bmi: number): BmiCategory {
  for (const cat of categories) {
    if (bmi < cat.max) return cat;
  }
  return categories[categories.length - 1];
}

export default function BmiCalculatorPage() {
  const [weight, setWeight] = useState<string>('70');
  const [weightUnit, setWeightUnit] = useState<WeightUnit>('kg');
  const [heightCm, setHeightCm] = useState<string>('175');
  const [heightFt, setHeightFt] = useState<string>('5');
  const [heightIn, setHeightIn] = useState<string>('9');
  const [heightUnit, setHeightUnit] = useState<HeightUnit>('cm');

  const bmi = useMemo(() => {
    let weightKg = parseFloat(weight) || 0;
    if (weightUnit === 'lbs') weightKg = weightKg * 0.453592;

    let heightM = 0;
    if (heightUnit === 'cm') {
      heightM = (parseFloat(heightCm) || 0) / 100;
    } else {
      const ft = parseFloat(heightFt) || 0;
      const inches = parseFloat(heightIn) || 0;
      heightM = (ft * 12 + inches) * 0.0254;
    }

    if (heightM <= 0 || weightKg <= 0) return 0;
    return weightKg / (heightM * heightM);
  }, [weight, weightUnit, heightCm, heightFt, heightIn, heightUnit]);

  const category = getCategory(bmi);

  // Gauge position: map BMI 10-40 to 0-100%
  const gaugePosition = Math.min(100, Math.max(0, ((bmi - 10) / 30) * 100));

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'BMI Calculator',
            url: 'https://calcfree.org/calculators/bmi',
            applicationCategory: 'HealthApplication',
            operatingSystem: 'Any',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
          }),
        }}
      />

      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          BMI Calculator
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Calculate your Body Mass Index and see where you fall on the BMI scale.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
        <div className="space-y-8">
          {/* Inputs */}
          <div className="calc-card">
            <div className="grid gap-5 sm:grid-cols-2">
              {/* Weight */}
              <div>
                <label className="calc-label">Weight</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    className="calc-input flex-1"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    min="0"
                    step="0.1"
                  />
                  <div className="flex overflow-hidden rounded-lg border border-gray-300 dark:border-gray-600">
                    <button
                      onClick={() => setWeightUnit('kg')}
                      className={`px-3 py-2 text-sm font-medium transition-colors ${
                        weightUnit === 'kg'
                          ? 'bg-primary-600 text-white'
                          : 'bg-white text-gray-600 hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-400'
                      }`}
                    >
                      kg
                    </button>
                    <button
                      onClick={() => setWeightUnit('lbs')}
                      className={`px-3 py-2 text-sm font-medium transition-colors ${
                        weightUnit === 'lbs'
                          ? 'bg-primary-600 text-white'
                          : 'bg-white text-gray-600 hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-400'
                      }`}
                    >
                      lbs
                    </button>
                  </div>
                </div>
              </div>

              {/* Height */}
              <div>
                <div className="flex items-center justify-between">
                  <label className="calc-label">Height</label>
                  <div className="mb-1.5 flex overflow-hidden rounded-lg border border-gray-300 dark:border-gray-600">
                    <button
                      onClick={() => setHeightUnit('cm')}
                      className={`px-2 py-1 text-xs font-medium transition-colors ${
                        heightUnit === 'cm'
                          ? 'bg-primary-600 text-white'
                          : 'bg-white text-gray-600 hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-400'
                      }`}
                    >
                      cm
                    </button>
                    <button
                      onClick={() => setHeightUnit('ftin')}
                      className={`px-2 py-1 text-xs font-medium transition-colors ${
                        heightUnit === 'ftin'
                          ? 'bg-primary-600 text-white'
                          : 'bg-white text-gray-600 hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-400'
                      }`}
                    >
                      ft/in
                    </button>
                  </div>
                </div>
                {heightUnit === 'cm' ? (
                  <input
                    type="number"
                    className="calc-input"
                    value={heightCm}
                    onChange={(e) => setHeightCm(e.target.value)}
                    min="0"
                    step="1"
                    placeholder="cm"
                  />
                ) : (
                  <div className="flex gap-2">
                    <div className="flex-1">
                      <input
                        type="number"
                        className="calc-input"
                        value={heightFt}
                        onChange={(e) => setHeightFt(e.target.value)}
                        min="0"
                        max="8"
                        step="1"
                        placeholder="ft"
                      />
                    </div>
                    <div className="flex-1">
                      <input
                        type="number"
                        className="calc-input"
                        value={heightIn}
                        onChange={(e) => setHeightIn(e.target.value)}
                        min="0"
                        max="11"
                        step="1"
                        placeholder="in"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Result */}
          {bmi > 0 && (
            <div className="calc-card">
              <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
                Your BMI
              </h2>

              <div className={`mb-6 rounded-xl p-6 text-center ${category.bgColor}`}>
                <p className={`text-5xl font-bold ${category.textColor}`}>
                  {bmi.toFixed(1)}
                </p>
                <p className={`mt-1 text-lg font-medium ${category.textColor}`}>
                  {category.label}
                </p>
              </div>

              {/* Visual gauge */}
              <div className="mb-2">
                <div className="relative h-6 overflow-hidden rounded-full">
                  <div className="flex h-full">
                    <div className="h-full flex-[18.5] bg-blue-400" />
                    <div className="h-full flex-[6.5] bg-green-400" />
                    <div className="h-full flex-[5] bg-yellow-400" />
                    <div className="h-full flex-[10] bg-red-400" />
                  </div>
                  {/* Indicator */}
                  <div
                    className="absolute top-0 h-full w-1 bg-gray-900 transition-all duration-500 dark:bg-white"
                    style={{ left: `${gaugePosition}%` }}
                  >
                    <div className="absolute -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-gray-900 px-2 py-0.5 text-xs text-white dark:bg-white dark:text-gray-900">
                      {bmi.toFixed(1)}
                    </div>
                  </div>
                </div>
                <div className="mt-1 flex justify-between text-xs text-gray-500 dark:text-gray-400">
                  <span>10</span>
                  <span>18.5</span>
                  <span>25</span>
                  <span>30</span>
                  <span>40</span>
                </div>
              </div>

              {/* Category labels */}
              <div className="mt-4 grid grid-cols-4 gap-2 text-center text-xs">
                {categories.map((cat) => (
                  <div
                    key={cat.label}
                    className={`rounded-lg p-2 ${
                      category.label === cat.label
                        ? cat.bgColor + ' font-semibold'
                        : 'text-gray-400'
                    }`}
                  >
                    <div className={`mb-1 mx-auto h-2 w-2 rounded-full ${cat.color}`} />
                    {cat.label}
                  </div>
                ))}
              </div>
            </div>
          )}

          <AdPlaceholder format="rectangle" />
        </div>

        <aside className="hidden lg:block">
          <AdPlaceholder format="sidebar" />
        </aside>
      </div>
    </div>
  );
}

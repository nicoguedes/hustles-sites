'use client';

import { useState, useMemo } from 'react';
import { AdPlaceholder } from '../../../components/AdPlaceholder';

interface BmiCategory {
  label: string;
  min: number;
  max: number;
  color: string;
  bgColor: string;
  textColor: string;
}

const categories: BmiCategory[] = [
  { label: 'Untergewicht', min: 0, max: 18.5, color: 'bg-blue-500', bgColor: 'bg-blue-50 dark:bg-blue-900/20', textColor: 'text-blue-600 dark:text-blue-400' },
  { label: 'Normalgewicht', min: 18.5, max: 25, color: 'bg-green-500', bgColor: 'bg-green-50 dark:bg-green-900/20', textColor: 'text-green-600 dark:text-green-400' },
  { label: 'Übergewicht', min: 25, max: 30, color: 'bg-yellow-500', bgColor: 'bg-yellow-50 dark:bg-yellow-900/20', textColor: 'text-yellow-600 dark:text-yellow-400' },
  { label: 'Adipositas', min: 30, max: 100, color: 'bg-red-500', bgColor: 'bg-red-50 dark:bg-red-900/20', textColor: 'text-red-600 dark:text-red-400' },
];

function getCategory(bmi: number): BmiCategory {
  for (const cat of categories) {
    if (bmi < cat.max) return cat;
  }
  return categories[categories.length - 1];
}

export default function BmiRechnerPage() {
  const [weight, setWeight] = useState<string>('70');
  const [heightCm, setHeightCm] = useState<string>('175');

  const bmi = useMemo(() => {
    const weightKg = parseFloat(weight) || 0;
    const heightM = (parseFloat(heightCm) || 0) / 100;

    if (heightM <= 0 || weightKg <= 0) return 0;
    return weightKg / (heightM * heightM);
  }, [weight, heightCm]);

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
            name: 'BMI Rechner',
            url: 'https://calcfree.org/de/rechner/bmi',
            applicationCategory: 'HealthApplication',
            operatingSystem: 'Any',
            inLanguage: 'de',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
          }),
        }}
      />

      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          BMI Rechner
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Berechnen Sie Ihren Body-Mass-Index und erfahren Sie, in welche Gewichtskategorie Sie fallen.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
        <div className="space-y-8">
          {/* Eingaben */}
          <div className="calc-card">
            <div className="grid gap-5 sm:grid-cols-2">
              {/* Gewicht */}
              <div>
                <label htmlFor="weight" className="calc-label">Gewicht (kg)</label>
                <input
                  id="weight"
                  type="number"
                  className="calc-input"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  min="0"
                  step="0.1"
                />
              </div>

              {/* Größe */}
              <div>
                <label htmlFor="height" className="calc-label">Größe (cm)</label>
                <input
                  id="height"
                  type="number"
                  className="calc-input"
                  value={heightCm}
                  onChange={(e) => setHeightCm(e.target.value)}
                  min="0"
                  step="1"
                />
              </div>
            </div>
          </div>

          {/* Ergebnis */}
          {bmi > 0 && (
            <div className="calc-card">
              <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
                Ihr BMI
              </h2>

              <div className={`mb-6 rounded-xl p-6 text-center ${category.bgColor}`}>
                <p className={`text-5xl font-bold ${category.textColor}`}>
                  {bmi.toFixed(1)}
                </p>
                <p className={`mt-1 text-lg font-medium ${category.textColor}`}>
                  {category.label}
                </p>
              </div>

              {/* Visuelle Skala */}
              <div className="mb-2">
                <div className="relative h-6 overflow-hidden rounded-full">
                  <div className="flex h-full">
                    <div className="h-full flex-[18.5] bg-blue-400" />
                    <div className="h-full flex-[6.5] bg-green-400" />
                    <div className="h-full flex-[5] bg-yellow-400" />
                    <div className="h-full flex-[10] bg-red-400" />
                  </div>
                  {/* Indikator */}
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
                  <span>18,5</span>
                  <span>25</span>
                  <span>30</span>
                  <span>40</span>
                </div>
              </div>

              {/* Kategorie-Labels */}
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

          {/* SEO Content */}
          <div className="calc-card prose prose-sm max-w-none dark:prose-invert">
            <h2>Was ist der BMI?</h2>
            <p>
              Der Body-Mass-Index (BMI) ist eine Maßzahl für die Bewertung des Körpergewichts
              eines Menschen in Relation zu seiner Körpergröße. Er berechnet sich aus dem
              Gewicht in Kilogramm geteilt durch die Körpergröße in Metern zum Quadrat.
            </p>
            <h2>BMI-Kategorien</h2>
            <ul>
              <li><strong>Untergewicht:</strong> BMI unter 18,5</li>
              <li><strong>Normalgewicht:</strong> BMI 18,5 bis 24,9</li>
              <li><strong>Übergewicht:</strong> BMI 25 bis 29,9</li>
              <li><strong>Adipositas:</strong> BMI 30 oder höher</li>
            </ul>
            <p>
              Bitte beachten Sie, dass der BMI nur ein grober Richtwert ist und weitere Faktoren
              wie Muskelmasse, Alter und Geschlecht nicht berücksichtigt.
            </p>
          </div>
        </div>

        <aside className="hidden lg:block">
          <AdPlaceholder format="sidebar" />
        </aside>
      </div>
    </div>
  );
}

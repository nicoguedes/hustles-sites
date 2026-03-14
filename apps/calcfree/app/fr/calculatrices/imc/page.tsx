'use client';

import { useState } from 'react';
import { AdPlaceholder } from '../../../components/AdPlaceholder';

interface CategorieIMC {
  label: string;
  min: number;
  max: number;
  couleur: string;
  bgCouleur: string;
}

const categories: CategorieIMC[] = [
  {
    label: 'Insuffisance pondérale',
    min: 0,
    max: 18.5,
    couleur: 'text-blue-600 dark:text-blue-400',
    bgCouleur: 'bg-blue-50 dark:bg-blue-900/20',
  },
  {
    label: 'Normal',
    min: 18.5,
    max: 25,
    couleur: 'text-emerald-600 dark:text-emerald-400',
    bgCouleur: 'bg-emerald-50 dark:bg-emerald-900/20',
  },
  {
    label: 'Surpoids',
    min: 25,
    max: 30,
    couleur: 'text-yellow-600 dark:text-yellow-400',
    bgCouleur: 'bg-yellow-50 dark:bg-yellow-900/20',
  },
  {
    label: 'Obésité classe I',
    min: 30,
    max: 35,
    couleur: 'text-orange-600 dark:text-orange-400',
    bgCouleur: 'bg-orange-50 dark:bg-orange-900/20',
  },
  {
    label: 'Obésité classe II',
    min: 35,
    max: 40,
    couleur: 'text-red-600 dark:text-red-400',
    bgCouleur: 'bg-red-50 dark:bg-red-900/20',
  },
  {
    label: 'Obésité classe III',
    min: 40,
    max: Infinity,
    couleur: 'text-red-800 dark:text-red-300',
    bgCouleur: 'bg-red-100 dark:bg-red-900/30',
  },
];

function getCategorie(imc: number): CategorieIMC {
  return categories.find((c) => imc >= c.min && imc < c.max) || categories[categories.length - 1];
}

export default function CalculateurIMCPage() {
  const [poids, setPoids] = useState<string>('70');
  const [taille, setTaille] = useState<string>('175');

  const poidsNum = parseFloat(poids) || 0;
  const tailleNum = parseFloat(taille) || 0;
  const tailleM = tailleNum / 100;

  const imc = tailleM > 0 ? poidsNum / (tailleM * tailleM) : 0;
  const categorie = getCategorie(imc);

  const poidsIdealMin = 18.5 * tailleM * tailleM;
  const poidsIdealMax = 25 * tailleM * tailleM;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Calculateur IMC — Indice de masse corporelle',
            url: 'https://calcfree.org/fr/calculatrices/imc',
            applicationCategory: 'HealthApplication',
            operatingSystem: 'Any',
            inLanguage: 'fr',
            description:
              'Calculez votre indice de masse corporelle (IMC) gratuitement. Découvrez votre catégorie de poids.',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
          }),
        }}
      />

      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Calculateur IMC
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Calculez votre indice de masse corporelle et découvrez dans quelle
          catégorie vous vous situez.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
        <div className="space-y-8">
          {/* Inputs */}
          <div className="calc-card">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="poids" className="calc-label">
                  Poids (kg)
                </label>
                <input
                  id="poids"
                  type="number"
                  className="calc-input"
                  value={poids}
                  onChange={(e) => setPoids(e.target.value)}
                  min="1"
                  max="500"
                  step="0.1"
                  placeholder="70"
                />
              </div>
              <div>
                <label htmlFor="taille" className="calc-label">
                  Taille (cm)
                </label>
                <input
                  id="taille"
                  type="number"
                  className="calc-input"
                  value={taille}
                  onChange={(e) => setTaille(e.target.value)}
                  min="50"
                  max="300"
                  step="1"
                  placeholder="175"
                />
              </div>
            </div>
          </div>

          {/* Result */}
          {imc > 0 && (
            <div className="calc-card">
              <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
                Votre résultat
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className={`rounded-lg p-6 ${categorie.bgCouleur}`}>
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                    Votre IMC
                  </p>
                  <p className={`text-4xl font-bold ${categorie.couleur}`}>
                    {imc.toFixed(1)}
                  </p>
                  <p className={`mt-2 text-lg font-semibold ${categorie.couleur}`}>
                    {categorie.label}
                  </p>
                </div>
                <div className="rounded-lg bg-gray-50 p-6 dark:bg-gray-800/50">
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                    Poids idéal (IMC 18,5 – 25)
                  </p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {poidsIdealMin.toFixed(1)} – {poidsIdealMax.toFixed(1)} kg
                  </p>
                </div>
              </div>

              {/* Categories table */}
              <div className="mt-6">
                <h3 className="mb-3 text-sm font-semibold text-gray-700 dark:text-gray-300">
                  Tableau des catégories IMC
                </h3>
                <div className="space-y-2">
                  {categories.map((cat) => (
                    <div
                      key={cat.label}
                      className={`flex items-center justify-between rounded-lg px-4 py-2 ${
                        imc >= cat.min && imc < cat.max
                          ? cat.bgCouleur + ' ring-2 ring-current ' + cat.couleur
                          : 'bg-gray-50 dark:bg-gray-800/30'
                      }`}
                    >
                      <span
                        className={`text-sm font-medium ${
                          imc >= cat.min && imc < cat.max
                            ? cat.couleur
                            : 'text-gray-600 dark:text-gray-400'
                        }`}
                      >
                        {cat.label}
                      </span>
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        {cat.max === Infinity
                          ? `≥ ${cat.min}`
                          : `${cat.min} – ${cat.max}`}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          <AdPlaceholder format="banner" />

          {/* SEO Content */}
          <div className="calc-card prose prose-gray max-w-none dark:prose-invert">
            <h2>Qu&apos;est-ce que l&apos;IMC ?</h2>
            <p>
              L&apos;indice de masse corporelle (IMC) est un indicateur qui
              permet d&apos;évaluer la corpulence d&apos;une personne. Il se
              calcule en divisant le poids (en kilogrammes) par le carré de la
              taille (en mètres) : <strong>IMC = poids / taille&sup2;</strong>.
            </p>

            <h3>Les catégories de l&apos;IMC selon l&apos;OMS</h3>
            <ul>
              <li><strong>Insuffisance pondérale</strong> : IMC inférieur à 18,5</li>
              <li><strong>Corpulence normale</strong> : IMC entre 18,5 et 25</li>
              <li><strong>Surpoids</strong> : IMC entre 25 et 30</li>
              <li><strong>Obésité</strong> : IMC supérieur ou égal à 30</li>
            </ul>

            <h3>Limites de l&apos;IMC</h3>
            <p>
              L&apos;IMC est un outil de dépistage utile mais il présente
              des limites. Il ne tient pas compte de la composition corporelle
              (masse musculaire vs masse grasse), de l&apos;âge, du sexe ni
              de la répartition des graisses. Les sportifs, les personnes
              âgées et les femmes enceintes peuvent obtenir des résultats
              qui ne reflètent pas fidèlement leur état de santé.
            </p>
            <p>
              Pour une évaluation complète de votre santé, consultez un
              professionnel de santé qui pourra prendre en compte l&apos;ensemble
              de vos facteurs individuels.
            </p>
          </div>
        </div>

        {/* Sidebar ad */}
        <aside className="hidden lg:block">
          <AdPlaceholder format="sidebar" />
        </aside>
      </div>
    </div>
  );
}

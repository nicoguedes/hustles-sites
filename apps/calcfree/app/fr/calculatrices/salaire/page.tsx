'use client';

import { useState } from 'react';
import { AdPlaceholder } from '../../../components/AdPlaceholder';

function formatEUR(value: number): string {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

type Periode = 'horaire' | 'journalier' | 'hebdomadaire' | 'bimensuel' | 'mensuel' | 'annuel';

const periodeLabels: Record<Periode, string> = {
  horaire: 'Horaire',
  journalier: 'Journalier',
  hebdomadaire: 'Hebdomadaire',
  bimensuel: 'Bimensuel',
  mensuel: 'Mensuel',
  annuel: 'Annuel',
};

// France: 35h/semaine standard, 52 semaines, ~21.67 jours/mois
const HEURES_PAR_SEMAINE = 35;
const SEMAINES_PAR_AN = 52;
const JOURS_PAR_SEMAINE = 5;
const MOIS_PAR_AN = 12;

function convertirSalaire(montant: number, de: Periode): Record<Periode, number> {
  // Convert to annual first
  let annuel = 0;
  switch (de) {
    case 'horaire':
      annuel = montant * HEURES_PAR_SEMAINE * SEMAINES_PAR_AN;
      break;
    case 'journalier':
      annuel = montant * JOURS_PAR_SEMAINE * SEMAINES_PAR_AN;
      break;
    case 'hebdomadaire':
      annuel = montant * SEMAINES_PAR_AN;
      break;
    case 'bimensuel':
      annuel = montant * 24; // 24 pay periods
      break;
    case 'mensuel':
      annuel = montant * MOIS_PAR_AN;
      break;
    case 'annuel':
      annuel = montant;
      break;
  }

  return {
    horaire: annuel / (HEURES_PAR_SEMAINE * SEMAINES_PAR_AN),
    journalier: annuel / (JOURS_PAR_SEMAINE * SEMAINES_PAR_AN),
    hebdomadaire: annuel / SEMAINES_PAR_AN,
    bimensuel: annuel / 24,
    mensuel: annuel / MOIS_PAR_AN,
    annuel,
  };
}

export default function CalculatriceSalairePage() {
  const [montant, setMontant] = useState<string>('2500');
  const [periode, setPeriode] = useState<Periode>('mensuel');
  const [heuresParSemaine, setHeuresParSemaine] = useState<string>('35');

  const montantNum = parseFloat(montant) || 0;
  const resultats = convertirSalaire(montantNum, periode);

  const periodes: Periode[] = ['horaire', 'journalier', 'hebdomadaire', 'bimensuel', 'mensuel', 'annuel'];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Calculatrice de salaire',
            url: 'https://calcfree.org/fr/calculatrices/salaire',
            applicationCategory: 'FinanceApplication',
            operatingSystem: 'Any',
            inLanguage: 'fr',
            description:
              'Convertissez votre salaire entre horaire, journalier, hebdomadaire, bimensuel, mensuel et annuel.',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
          }),
        }}
      />

      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Calculatrice de salaire
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Convertissez votre salaire entre différentes périodes : horaire,
          journalier, hebdomadaire, bimensuel, mensuel et annuel.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
        <div className="space-y-8">
          {/* Inputs */}
          <div className="calc-card">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="montant" className="calc-label">
                  Montant (&euro;)
                </label>
                <input
                  id="montant"
                  type="number"
                  className="calc-input"
                  value={montant}
                  onChange={(e) => setMontant(e.target.value)}
                  min="0"
                  step="10"
                  placeholder="2500"
                />
              </div>
              <div>
                <label htmlFor="periode" className="calc-label">
                  Période
                </label>
                <select
                  id="periode"
                  value={periode}
                  onChange={(e) => setPeriode(e.target.value as Periode)}
                  className="calc-input"
                >
                  {periodes.map((p) => (
                    <option key={p} value={p}>
                      {periodeLabels[p]}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="heures" className="calc-label">
                  Heures par semaine
                </label>
                <input
                  id="heures"
                  type="number"
                  className="calc-input"
                  value={heuresParSemaine}
                  onChange={(e) => setHeuresParSemaine(e.target.value)}
                  min="1"
                  max="80"
                  step="1"
                />
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="calc-card">
            <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
              Résultat de la conversion
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {periodes.map((p) => (
                <div
                  key={p}
                  className={`rounded-lg p-4 ${
                    p === periode
                      ? 'bg-emerald-50 ring-2 ring-emerald-500 dark:bg-emerald-900/20'
                      : 'bg-gray-50 dark:bg-gray-800/50'
                  }`}
                >
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                    {periodeLabels[p]}
                  </p>
                  <p
                    className={`text-xl font-bold ${
                      p === periode
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-gray-900 dark:text-white'
                    }`}
                  >
                    {formatEUR(resultats[p])}
                  </p>
                  {p === periode && (
                    <p className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">
                      Valeur saisie
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          <AdPlaceholder format="banner" />

          {/* SEO Content */}
          <div className="calc-card prose prose-gray max-w-none dark:prose-invert">
            <h2>Comment convertir son salaire ?</h2>
            <p>
              Il est souvent utile de convertir son salaire entre différentes
              périodes pour comparer des offres d&apos;emploi ou mieux
              comprendre sa rémunération. En France, la durée légale du travail
              est de 35 heures par semaine.
            </p>

            <h3>Les bases du calcul</h3>
            <ul>
              <li>
                <strong>Salaire horaire vers annuel</strong> : multipliez par
                le nombre d&apos;heures hebdomadaires, puis par 52 semaines.
              </li>
              <li>
                <strong>Salaire mensuel vers horaire</strong> : divisez par le
                nombre d&apos;heures mensuelles (environ 151,67 h pour 35 h/semaine).
              </li>
              <li>
                <strong>Salaire annuel vers mensuel</strong> : divisez par 12 mois.
              </li>
            </ul>

            <h3>Le SMIC en France</h3>
            <p>
              Le SMIC (Salaire Minimum Interprofessionnel de Croissance) est le
              salaire minimum légal en France. Il est réévalué chaque année au
              1er janvier. Il est important de vérifier que votre rémunération
              respecte ce minimum légal.
            </p>

            <h3>Salaire brut et salaire net</h3>
            <p>
              En France, le salaire brut comprend les cotisations sociales
              salariales. Le salaire net est ce que vous recevez effectivement
              sur votre compte bancaire. En général, le salaire net représente
              environ 75 à 80 % du salaire brut pour un salarié du secteur
              privé.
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

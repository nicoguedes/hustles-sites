'use client';

import { useState, useMemo } from 'react';
import { AdPlaceholder } from '../../../components/AdPlaceholder';

function formatEUR(value: number): string {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

interface AmortizationRow {
  mois: number;
  mensualite: number;
  amortissement: number;
  interets: number;
  soldeRestant: number;
}

function calculerAmortissement(
  montant: number,
  tauxMensuel: number,
  duree: number
): AmortizationRow[] {
  const rows: AmortizationRow[] = [];
  if (montant <= 0 || duree <= 0) return rows;

  let solde = montant;
  let mensualite: number;

  if (tauxMensuel === 0) {
    mensualite = montant / duree;
  } else {
    mensualite =
      (montant * tauxMensuel * Math.pow(1 + tauxMensuel, duree)) /
      (Math.pow(1 + tauxMensuel, duree) - 1);
  }

  for (let i = 1; i <= duree; i++) {
    const interets = solde * tauxMensuel;
    const amortissement = mensualite - interets;
    solde = Math.max(0, solde - amortissement);

    rows.push({
      mois: i,
      mensualite,
      amortissement,
      interets,
      soldeRestant: solde,
    });
  }

  return rows;
}

export default function CalculatricePretPage() {
  const [montant, setMontant] = useState<string>('10000');
  const [taux, setTaux] = useState<string>('5');
  const [dureeValeur, setDureeValeur] = useState<string>('36');
  const [dureeUnite, setDureeUnite] = useState<'mois' | 'annees'>('mois');
  const [showFullTable, setShowFullTable] = useState(false);

  const montantNum = parseFloat(montant) || 0;
  const tauxAnnuel = parseFloat(taux) || 0;
  const tauxMensuel = tauxAnnuel / 100 / 12;
  const dureeMois =
    dureeUnite === 'annees'
      ? (parseFloat(dureeValeur) || 0) * 12
      : parseFloat(dureeValeur) || 0;

  const tableau = useMemo(
    () => calculerAmortissement(montantNum, tauxMensuel, dureeMois),
    [montantNum, tauxMensuel, dureeMois]
  );

  const mensualite = tableau.length > 0 ? tableau[0].mensualite : 0;
  const totalInterets = tableau.reduce((sum, row) => sum + row.interets, 0);
  const coutTotal = tableau.reduce((sum, row) => sum + row.mensualite, 0);

  const displayedRows = showFullTable ? tableau : tableau.slice(0, 12);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Calculatrice de prêt',
            url: 'https://calcfree.org/fr/calculatrices/pret',
            applicationCategory: 'FinanceApplication',
            operatingSystem: 'Any',
            inLanguage: 'fr',
            description:
              'Calculez vos mensualités de prêt, le coût total et les intérêts. Tableau d\'amortissement détaillé.',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
          }),
        }}
      />

      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Calculatrice de prêt
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Calculez vos mensualités, le coût total de votre crédit et consultez
          le tableau d&apos;amortissement détaillé.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
        <div className="space-y-8">
          {/* Inputs */}
          <div className="calc-card">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="montant" className="calc-label">
                  Montant du prêt (&euro;)
                </label>
                <input
                  id="montant"
                  type="number"
                  className="calc-input"
                  value={montant}
                  onChange={(e) => setMontant(e.target.value)}
                  min="0"
                  step="1000"
                  placeholder="10000"
                />
              </div>
              <div>
                <label htmlFor="taux" className="calc-label">
                  Taux d&apos;intérêt annuel (%)
                </label>
                <input
                  id="taux"
                  type="number"
                  className="calc-input"
                  value={taux}
                  onChange={(e) => setTaux(e.target.value)}
                  min="0"
                  max="100"
                  step="0.1"
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="duree" className="calc-label">
                  Durée
                </label>
                <div className="flex gap-2">
                  <input
                    id="duree"
                    type="number"
                    className="calc-input flex-1"
                    value={dureeValeur}
                    onChange={(e) => setDureeValeur(e.target.value)}
                    min="1"
                    step="1"
                  />
                  <select
                    value={dureeUnite}
                    onChange={(e) =>
                      setDureeUnite(e.target.value as 'mois' | 'annees')
                    }
                    className="calc-input w-28"
                  >
                    <option value="mois">Mois</option>
                    <option value="annees">Années</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="calc-card">
            <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
              Résultat
            </h2>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-lg bg-emerald-50 p-4 dark:bg-emerald-900/20">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  Mensualité
                </p>
                <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                  {formatEUR(mensualite)}
                </p>
              </div>
              <div className="rounded-lg bg-red-50 p-4 dark:bg-red-900/20">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  Total des intérêts
                </p>
                <p className="text-2xl font-bold text-red-600 dark:text-red-400">
                  {formatEUR(totalInterets)}
                </p>
              </div>
              <div className="rounded-lg bg-cyan-50 p-4 dark:bg-cyan-900/20">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  Coût total
                </p>
                <p className="text-2xl font-bold text-cyan-600 dark:text-cyan-400">
                  {formatEUR(coutTotal)}
                </p>
              </div>
            </div>
          </div>

          <AdPlaceholder format="banner" />

          {/* Amortization Table */}
          {tableau.length > 0 && (
            <div className="calc-card overflow-hidden">
              <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
                Tableau d&apos;amortissement
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="px-3 py-2 font-medium text-gray-500 dark:text-gray-400">
                        Mois
                      </th>
                      <th className="px-3 py-2 font-medium text-gray-500 dark:text-gray-400">
                        Mensualité
                      </th>
                      <th className="px-3 py-2 font-medium text-gray-500 dark:text-gray-400">
                        Amortissement
                      </th>
                      <th className="px-3 py-2 font-medium text-gray-500 dark:text-gray-400">
                        Intérêts
                      </th>
                      <th className="px-3 py-2 font-medium text-gray-500 dark:text-gray-400">
                        Solde restant
                      </th>
                    </tr>
                  </thead>
                  <tbody className="text-gray-700 dark:text-gray-300">
                    {displayedRows.map((row) => (
                      <tr
                        key={row.mois}
                        className="border-b border-gray-100 dark:border-gray-800"
                      >
                        <td className="px-3 py-2">{row.mois}</td>
                        <td className="px-3 py-2 font-medium">
                          {formatEUR(row.mensualite)}
                        </td>
                        <td className="px-3 py-2 text-emerald-600 dark:text-emerald-400">
                          {formatEUR(row.amortissement)}
                        </td>
                        <td className="px-3 py-2 text-red-500 dark:text-red-400">
                          {formatEUR(row.interets)}
                        </td>
                        <td className="px-3 py-2">{formatEUR(row.soldeRestant)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {tableau.length > 12 && (
                <button
                  onClick={() => setShowFullTable(!showFullTable)}
                  className="mt-4 text-sm font-medium text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300"
                >
                  {showFullTable
                    ? 'Afficher moins'
                    : `Afficher les ${tableau.length} mois`}
                </button>
              )}
            </div>
          )}

          <AdPlaceholder format="rectangle" />

          {/* SEO Content */}
          <div className="calc-card prose prose-gray max-w-none dark:prose-invert">
            <h2>Comment fonctionne un prêt à taux fixe ?</h2>
            <p>
              Un prêt à taux fixe est un crédit dont le taux d&apos;intérêt
              reste constant pendant toute la durée du remboursement. Chaque
              mensualité comprend une part d&apos;amortissement (qui réduit le
              capital restant dû) et une part d&apos;intérêts (calculée sur le
              solde restant).
            </p>

            <h3>La formule de calcul de la mensualité</h3>
            <p>
              La mensualité est calculée avec la formule suivante :
              <strong> M = C &times; i / (1 - (1 + i)^(-n))</strong>, où :
            </p>
            <ul>
              <li><strong>M</strong> = mensualité</li>
              <li><strong>C</strong> = capital emprunté</li>
              <li><strong>i</strong> = taux d&apos;intérêt mensuel</li>
              <li><strong>n</strong> = nombre de mensualités</li>
            </ul>

            <h3>Conseils pour votre emprunt</h3>
            <ul>
              <li>
                Comparez les offres de plusieurs établissements bancaires avant
                de vous engager.
              </li>
              <li>
                Tenez compte du taux annuel effectif global (TAEG) qui inclut
                tous les frais.
              </li>
              <li>
                Privilégiez une durée plus courte si possible pour réduire le
                coût total des intérêts.
              </li>
              <li>
                N&apos;oubliez pas de prendre en compte l&apos;assurance
                emprunteur dans votre budget.
              </li>
            </ul>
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

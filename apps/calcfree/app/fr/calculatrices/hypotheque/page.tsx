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

export default function CalculatriceHypothequePage() {
  const [prixBien, setPrixBien] = useState<string>('300000');
  const [apport, setApport] = useState<string>('60000');
  const [apportMode, setApportMode] = useState<'valeur' | 'pourcentage'>('valeur');
  const [taux, setTaux] = useState<string>('3.5');
  const [dureeAnnees, setDureeAnnees] = useState<string>('25');
  const [showFullTable, setShowFullTable] = useState(false);

  const prixBienNum = parseFloat(prixBien) || 0;
  const tauxAnnuel = parseFloat(taux) || 0;
  const tauxMensuel = tauxAnnuel / 100 / 12;
  const dureeMois = (parseFloat(dureeAnnees) || 0) * 12;

  const apportNum = useMemo(() => {
    if (apportMode === 'pourcentage') {
      const pct = parseFloat(apport) || 0;
      return (pct / 100) * prixBienNum;
    }
    return parseFloat(apport) || 0;
  }, [apport, apportMode, prixBienNum]);

  const montantEmprunte = Math.max(0, prixBienNum - apportNum);

  const tableau = useMemo(
    () => calculerAmortissement(montantEmprunte, tauxMensuel, dureeMois),
    [montantEmprunte, tauxMensuel, dureeMois]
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
            name: 'Calculatrice hypothécaire — Simulateur de prêt immobilier',
            url: 'https://calcfree.org/fr/calculatrices/hypotheque',
            applicationCategory: 'FinanceApplication',
            operatingSystem: 'Any',
            inLanguage: 'fr',
            description:
              'Simulez votre prêt immobilier : mensualité, coût total, intérêts et tableau d\'amortissement.',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
          }),
        }}
      />

      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Calculatrice hypothécaire
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Simulez votre prêt immobilier et consultez le tableau
          d&apos;amortissement détaillé pour planifier votre achat.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
        <div className="space-y-8">
          {/* Inputs */}
          <div className="calc-card">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="prixBien" className="calc-label">
                  Prix du bien (&euro;)
                </label>
                <input
                  id="prixBien"
                  type="number"
                  className="calc-input"
                  value={prixBien}
                  onChange={(e) => setPrixBien(e.target.value)}
                  min="0"
                  step="10000"
                  placeholder="300000"
                />
              </div>
              <div>
                <label htmlFor="apport" className="calc-label">
                  Apport personnel ({apportMode === 'valeur' ? '€' : '%'})
                </label>
                <div className="flex gap-2">
                  <input
                    id="apport"
                    type="number"
                    className="calc-input flex-1"
                    value={apport}
                    onChange={(e) => setApport(e.target.value)}
                    min="0"
                    step={apportMode === 'valeur' ? '1000' : '1'}
                  />
                  <select
                    value={apportMode}
                    onChange={(e) => {
                      const newMode = e.target.value as 'valeur' | 'pourcentage';
                      if (newMode === 'pourcentage' && apportMode === 'valeur') {
                        const pct = prixBienNum > 0
                          ? ((parseFloat(apport) || 0) / prixBienNum) * 100
                          : 20;
                        setApport(pct.toFixed(0));
                      } else if (newMode === 'valeur' && apportMode === 'pourcentage') {
                        const val = ((parseFloat(apport) || 0) / 100) * prixBienNum;
                        setApport(val.toFixed(0));
                      }
                      setApportMode(newMode);
                    }}
                    className="calc-input w-24"
                  >
                    <option value="valeur">&euro;</option>
                    <option value="pourcentage">%</option>
                  </select>
                </div>
                {apportMode === 'pourcentage' && (
                  <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                    = {formatEUR(apportNum)}
                  </p>
                )}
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
              <div>
                <label htmlFor="duree" className="calc-label">
                  Durée (années)
                </label>
                <input
                  id="duree"
                  type="number"
                  className="calc-input"
                  value={dureeAnnees}
                  onChange={(e) => setDureeAnnees(e.target.value)}
                  min="1"
                  max="35"
                  step="1"
                />
                <input
                  type="range"
                  className="mt-2 w-full accent-emerald-600"
                  value={dureeAnnees}
                  onChange={(e) => setDureeAnnees(e.target.value)}
                  min="1"
                  max="35"
                  step="1"
                />
                <div className="mt-1 flex justify-between text-xs text-gray-400">
                  <span>1 an</span>
                  <span>{parseFloat(dureeAnnees) || 0} ans</span>
                  <span>35 ans</span>
                </div>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="calc-card">
            <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
              Résultat
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div className="rounded-lg bg-emerald-50 p-4 dark:bg-emerald-900/20">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  Montant emprunté
                </p>
                <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                  {formatEUR(montantEmprunte)}
                </p>
              </div>
              <div className="rounded-lg bg-teal-50 p-4 dark:bg-teal-900/20">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  Mensualité
                </p>
                <p className="text-2xl font-bold text-teal-600 dark:text-teal-400">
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
              <div className="rounded-lg bg-cyan-50 p-4 dark:bg-cyan-900/20 sm:col-span-2 lg:col-span-3">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  Coût total du crédit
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
            <h2>Comment fonctionne un prêt immobilier en France ?</h2>
            <p>
              En France, le prêt immobilier est le moyen le plus courant de
              financer l&apos;achat d&apos;un bien. Les banques proposent des
              prêts à taux fixe ou variable, généralement sur des durées
              allant de 10 à 25 ans (parfois jusqu&apos;à 30 ans).
            </p>

            <h3>L&apos;apport personnel</h3>
            <p>
              L&apos;apport personnel est la somme que vous investissez
              de vos propres fonds dans l&apos;achat. En général, les banques
              recommandent un apport d&apos;au moins 10 à 20 % du prix du
              bien. Un apport plus élevé permet d&apos;obtenir de meilleures
              conditions de prêt et de réduire le coût total des intérêts.
            </p>

            <h3>Les frais à prévoir</h3>
            <ul>
              <li>
                <strong>Frais de notaire</strong> : environ 7 à 8 % dans
                l&apos;ancien, 2 à 3 % dans le neuf.
              </li>
              <li>
                <strong>Assurance emprunteur</strong> : obligatoire, elle
                couvre le décès, l&apos;invalidité et l&apos;incapacité
                de travail.
              </li>
              <li>
                <strong>Frais de dossier</strong> : facturés par la banque
                pour le traitement de votre demande.
              </li>
              <li>
                <strong>Garantie</strong> : cautionnement, hypothèque ou
                privilège de prêteur de deniers (PPD).
              </li>
            </ul>

            <h3>Conseils pour votre prêt immobilier</h3>
            <ul>
              <li>
                Comparez les offres de plusieurs banques et courtiers pour
                obtenir le meilleur taux.
              </li>
              <li>
                Vérifiez le taux d&apos;endettement : il ne doit pas dépasser
                35 % de vos revenus nets (recommandation du HCSF).
              </li>
              <li>
                Pensez aux remboursements anticipés pour réduire la durée
                ou les mensualités de votre prêt.
              </li>
              <li>
                N&apos;oubliez pas de négocier l&apos;assurance emprunteur,
                qui peut représenter un coût significatif sur la durée du prêt.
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

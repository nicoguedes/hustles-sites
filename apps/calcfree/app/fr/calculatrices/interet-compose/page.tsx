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

function formatPct(value: number): string {
  return value.toFixed(2).replace('.', ',') + ' %';
}

interface YearRow {
  annee: number;
  solde: number;
  versementsCumules: number;
  interetsCumules: number;
}

export default function CalculatriceInteretComposePage() {
  const [capital, setCapital] = useState<string>('1000');
  const [mensuel, setMensuel] = useState<string>('200');
  const [taux, setTaux] = useState<string>('5');
  const [dureeValeur, setDureeValeur] = useState<string>('10');
  const [dureeUnite, setDureeUnite] = useState<'annees' | 'mois'>('annees');

  const c = parseFloat(capital) || 0;
  const m = parseFloat(mensuel) || 0;
  const tauxAnnuel = parseFloat(taux) || 0;
  const r = tauxAnnuel / 100 / 12;
  const n =
    dureeUnite === 'annees'
      ? (parseFloat(dureeValeur) || 0) * 12
      : parseFloat(dureeValeur) || 0;

  const totalInvesti = c + m * n;

  let montantFinal = 0;
  if (r > 0 && n > 0) {
    montantFinal =
      c * Math.pow(1 + r, n) + m * ((Math.pow(1 + r, n) - 1) / r);
  } else if (n > 0) {
    montantFinal = c + m * n;
  }

  const interetsGagnes = montantFinal - totalInvesti;
  const rendement = totalInvesti > 0 ? (interetsGagnes / totalInvesti) * 100 : 0;
  const investiPct = montantFinal > 0 ? (totalInvesti / montantFinal) * 100 : 0;
  const interetsPct = montantFinal > 0 ? (interetsGagnes / montantFinal) * 100 : 0;

  const totalAnnees = dureeUnite === 'annees' ? Math.ceil(parseFloat(dureeValeur) || 0) : Math.ceil(n / 12);

  const evolutionAnnuelle = useMemo(() => {
    const rows: YearRow[] = [];
    if (n <= 0) return rows;

    for (let annee = 1; annee <= totalAnnees; annee++) {
      const mois = Math.min(annee * 12, n);
      let solde = 0;
      if (r > 0) {
        solde =
          c * Math.pow(1 + r, mois) + m * ((Math.pow(1 + r, mois) - 1) / r);
      } else {
        solde = c + m * mois;
      }
      const versementsCumules = c + m * mois;
      const interets = solde - versementsCumules;
      rows.push({
        annee,
        solde,
        versementsCumules,
        interetsCumules: interets,
      });
    }
    return rows;
  }, [c, m, r, n, totalAnnees]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Calculatrice d\'intérêt composé',
            url: 'https://calcfree.org/fr/calculatrices/interet-compose',
            applicationCategory: 'FinanceApplication',
            operatingSystem: 'Any',
            inLanguage: 'fr',
            description:
              'Simulez vos investissements avec les intérêts composés. Versements mensuels, taux personnalisé et résultat détaillé.',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
          }),
        }}
      />

      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Calculatrice d&apos;intérêt composé
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Simulez vos investissements et découvrez la puissance des intérêts
          composés au fil du temps.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
        <div className="space-y-8">
          {/* Inputs */}
          <div className="calc-card">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="capital" className="calc-label">
                  Capital initial (&euro;)
                </label>
                <input
                  id="capital"
                  type="number"
                  className="calc-input"
                  value={capital}
                  onChange={(e) => setCapital(e.target.value)}
                  min="0"
                  step="100"
                  placeholder="1000"
                />
              </div>
              <div>
                <label htmlFor="mensuel" className="calc-label">
                  Versement mensuel (&euro;)
                </label>
                <input
                  id="mensuel"
                  type="number"
                  className="calc-input"
                  value={mensuel}
                  onChange={(e) => setMensuel(e.target.value)}
                  min="0"
                  step="50"
                  placeholder="200"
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
              <div>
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
                      setDureeUnite(e.target.value as 'annees' | 'mois')
                    }
                    className="calc-input w-28"
                  >
                    <option value="annees">Années</option>
                    <option value="mois">Mois</option>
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
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-lg bg-emerald-50 p-4 dark:bg-emerald-900/20">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  Montant final
                </p>
                <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                  {formatEUR(montantFinal)}
                </p>
              </div>
              <div className="rounded-lg bg-teal-50 p-4 dark:bg-teal-900/20">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  Total investi
                </p>
                <p className="text-2xl font-bold text-teal-600 dark:text-teal-400">
                  {formatEUR(totalInvesti)}
                </p>
              </div>
              <div className="rounded-lg bg-cyan-50 p-4 dark:bg-cyan-900/20">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  Intérêts gagnés
                </p>
                <p className="text-2xl font-bold text-cyan-600 dark:text-cyan-400">
                  {formatEUR(interetsGagnes)}
                </p>
              </div>
              <div className="rounded-lg bg-sky-50 p-4 dark:bg-sky-900/20">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  Rendement
                </p>
                <p className="text-2xl font-bold text-sky-600 dark:text-sky-400">
                  {formatPct(rendement)}
                </p>
              </div>
            </div>

            {/* Visual bar */}
            {montantFinal > 0 && (
              <div className="mt-6">
                <p className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                  Composition du montant
                </p>
                <div className="flex h-8 overflow-hidden rounded-full">
                  <div
                    className="flex items-center justify-center bg-teal-500 text-xs font-medium text-white transition-all duration-500"
                    style={{ width: `${investiPct}%` }}
                  >
                    {investiPct > 15 && `${investiPct.toFixed(0)} %`}
                  </div>
                  <div
                    className="flex items-center justify-center bg-cyan-500 text-xs font-medium text-white transition-all duration-500"
                    style={{ width: `${interetsPct}%` }}
                  >
                    {interetsPct > 15 && `${interetsPct.toFixed(0)} %`}
                  </div>
                </div>
                <div className="mt-2 flex gap-4 text-xs text-gray-500 dark:text-gray-400">
                  <span className="flex items-center gap-1">
                    <span className="inline-block h-3 w-3 rounded-full bg-teal-500"></span>
                    Investi
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="inline-block h-3 w-3 rounded-full bg-cyan-500"></span>
                    Intérêts
                  </span>
                </div>
              </div>
            )}
          </div>

          <AdPlaceholder format="banner" />

          {/* Year-by-year table */}
          {evolutionAnnuelle.length > 0 && (
            <div className="calc-card overflow-hidden">
              <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
                Évolution année par année
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="px-3 py-2 font-medium text-gray-500 dark:text-gray-400">
                        Année
                      </th>
                      <th className="px-3 py-2 font-medium text-gray-500 dark:text-gray-400">
                        Solde
                      </th>
                      <th className="px-3 py-2 font-medium text-gray-500 dark:text-gray-400">
                        Versements cumulés
                      </th>
                      <th className="px-3 py-2 font-medium text-gray-500 dark:text-gray-400">
                        Intérêts cumulés
                      </th>
                    </tr>
                  </thead>
                  <tbody className="text-gray-700 dark:text-gray-300">
                    {evolutionAnnuelle.map((row) => (
                      <tr
                        key={row.annee}
                        className="border-b border-gray-100 dark:border-gray-800"
                      >
                        <td className="px-3 py-2">{row.annee}</td>
                        <td className="px-3 py-2 font-medium text-emerald-600 dark:text-emerald-400">
                          {formatEUR(row.solde)}
                        </td>
                        <td className="px-3 py-2">{formatEUR(row.versementsCumules)}</td>
                        <td className="px-3 py-2 text-cyan-600 dark:text-cyan-400">
                          {formatEUR(row.interetsCumules)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          <AdPlaceholder format="rectangle" />

          {/* SEO Content */}
          <div className="calc-card prose prose-gray max-w-none dark:prose-invert">
            <h2>Qu&apos;est-ce que l&apos;intérêt composé ?</h2>
            <p>
              L&apos;intérêt composé est le rendement calculé sur le capital
              initial plus les intérêts accumulés des périodes précédentes.
              Contrairement à l&apos;intérêt simple, où le rendement est calculé
              uniquement sur le montant initial, avec l&apos;intérêt composé
              votre argent croît de manière exponentielle — c&apos;est l&apos;effet
              des &laquo; intérêts sur les intérêts &raquo;.
            </p>

            <h3>Comment fonctionne la formule de l&apos;intérêt composé ?</h3>
            <p>
              La formule de base est : <strong>M = C &times; (1 + i)^n</strong>, où :
            </p>
            <ul>
              <li><strong>M</strong> = montant final</li>
              <li><strong>C</strong> = capital initial (montant investi)</li>
              <li><strong>i</strong> = taux d&apos;intérêt par période</li>
              <li><strong>n</strong> = nombre de périodes</li>
            </ul>
            <p>
              Lorsqu&apos;il y a des versements mensuels réguliers, le calcul
              prend en compte chaque contribution qui génère des intérêts
              pendant le temps restant jusqu&apos;à la fin de la période.
            </p>

            <h3>Conseils pour maximiser vos rendements</h3>
            <ul>
              <li>
                Commencez à investir le plus tôt possible — le temps est le
                meilleur allié des intérêts composés.
              </li>
              <li>
                Effectuez des versements mensuels réguliers, même modestes.
              </li>
              <li>
                Comparez les différents taux et produits avant d&apos;investir.
              </li>
              <li>
                Réinvestissez les rendements pour profiter pleinement de
                l&apos;effet des intérêts composés.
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

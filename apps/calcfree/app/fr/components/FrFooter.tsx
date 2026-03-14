import Link from 'next/link';

export function FrFooter() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-900">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              Finance
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/fr/calculatrices/interet-compose" className="text-sm text-gray-600 hover:text-emerald-600 dark:text-gray-400 dark:hover:text-emerald-400">
                  Calculatrice d&apos;intérêt composé
                </Link>
              </li>
              <li>
                <Link href="/fr/calculatrices/pret" className="text-sm text-gray-600 hover:text-emerald-600 dark:text-gray-400 dark:hover:text-emerald-400">
                  Calculatrice de prêt
                </Link>
              </li>
              <li>
                <Link href="/fr/calculatrices/hypotheque" className="text-sm text-gray-600 hover:text-emerald-600 dark:text-gray-400 dark:hover:text-emerald-400">
                  Calculatrice hypothécaire
                </Link>
              </li>
              <li>
                <Link href="/fr/calculatrices/salaire" className="text-sm text-gray-600 hover:text-emerald-600 dark:text-gray-400 dark:hover:text-emerald-400">
                  Calculatrice de salaire
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              Outils
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/fr/calculatrices/pourcentage" className="text-sm text-gray-600 hover:text-emerald-600 dark:text-gray-400 dark:hover:text-emerald-400">
                  Calculatrice de pourcentage
                </Link>
              </li>
              <li>
                <Link href="/fr/calculatrices/imc" className="text-sm text-gray-600 hover:text-emerald-600 dark:text-gray-400 dark:hover:text-emerald-400">
                  Calculateur IMC
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              À propos
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              CalcFree propose des calculatrices en ligne gratuites, rapides et précises. Sans inscription requise.
            </p>
            <div className="mt-3 flex gap-2">
              <Link
                href="/"
                className="inline-block text-sm text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300"
              >
                English Version &rarr;
              </Link>
              <Link
                href="/pt-br"
                className="inline-block text-sm text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300"
              >
                Versão Português &rarr;
              </Link>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-200 pt-6 text-center text-sm text-gray-500 dark:border-gray-700 dark:text-gray-400">
          &copy; {new Date().getFullYear()} CalcFree. Tous droits réservés.
        </div>
      </div>
    </footer>
  );
}

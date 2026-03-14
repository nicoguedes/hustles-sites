import Link from 'next/link';

export function DeFooter() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-900">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              Finanzrechner
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/de/rechner/zinseszins" className="text-sm text-gray-600 hover:text-emerald-600 dark:text-gray-400 dark:hover:text-emerald-400">
                  Zinseszinsrechner
                </Link>
              </li>
              <li>
                <Link href="/de/rechner/kredit" className="text-sm text-gray-600 hover:text-emerald-600 dark:text-gray-400 dark:hover:text-emerald-400">
                  Kreditrechner
                </Link>
              </li>
              <li>
                <Link href="/de/rechner/hypothek" className="text-sm text-gray-600 hover:text-emerald-600 dark:text-gray-400 dark:hover:text-emerald-400">
                  Hypothekenrechner
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              Weitere Rechner
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/de/rechner/prozent" className="text-sm text-gray-600 hover:text-emerald-600 dark:text-gray-400 dark:hover:text-emerald-400">
                  Prozentrechner
                </Link>
              </li>
              <li>
                <Link href="/de/rechner/gehalt" className="text-sm text-gray-600 hover:text-emerald-600 dark:text-gray-400 dark:hover:text-emerald-400">
                  Gehaltsrechner
                </Link>
              </li>
              <li>
                <Link href="/de/rechner/bmi" className="text-sm text-gray-600 hover:text-emerald-600 dark:text-gray-400 dark:hover:text-emerald-400">
                  BMI Rechner
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              Über uns
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              CalcFree bietet kostenlose Online-Rechner — schnell, genau und ohne Anmeldung.
            </p>
            <Link
              href="/"
              className="mt-3 inline-block text-sm text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300"
            >
              English Version &rarr;
            </Link>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-200 pt-6 text-center text-sm text-gray-500 dark:border-gray-700 dark:text-gray-400">
          &copy; {new Date().getFullYear()} CalcFree. Alle Rechte vorbehalten.
        </div>
      </div>
    </footer>
  );
}

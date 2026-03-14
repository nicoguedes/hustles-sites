import Link from 'next/link';

export function EsFooter() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-900">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              Finanzas
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/es/calculadoras/interes-compuesto" className="text-sm text-gray-600 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400">
                  Calculadora de Interés Compuesto
                </Link>
              </li>
              <li>
                <Link href="/es/calculadoras/prestamo" className="text-sm text-gray-600 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400">
                  Calculadora de Préstamo
                </Link>
              </li>
              <li>
                <Link href="/es/calculadoras/hipoteca" className="text-sm text-gray-600 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400">
                  Calculadora de Hipoteca
                </Link>
              </li>
              <li>
                <Link href="/es/calculadoras/salario" className="text-sm text-gray-600 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400">
                  Calculadora de Salario
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              Herramientas
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/es/calculadoras/porcentaje" className="text-sm text-gray-600 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400">
                  Calculadora de Porcentaje
                </Link>
              </li>
              <li>
                <Link href="/es/calculadoras/imc" className="text-sm text-gray-600 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400">
                  Calculadora de IMC
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              Acerca de
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              CalcFree ofrece calculadoras online gratis, rápidas y precisas. Sin necesidad de registro.
            </p>
            <div className="mt-3 flex gap-3">
              <Link
                href="/"
                className="inline-block text-sm text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300"
              >
                English Version &rarr;
              </Link>
              <Link
                href="/pt-br"
                className="inline-block text-sm text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300"
              >
                Versão em Português &rarr;
              </Link>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-200 pt-6 text-center text-sm text-gray-500 dark:border-gray-700 dark:text-gray-400">
          &copy; {new Date().getFullYear()} CalcFree. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}

import Link from 'next/link';

export function PtBrFooter() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-900">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              Trabalhista
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/pt-br/calculadoras/inss" className="text-sm text-gray-600 hover:text-emerald-600 dark:text-gray-400 dark:hover:text-emerald-400">
                  Calculadora de INSS
                </Link>
              </li>
              <li>
                <Link href="/pt-br/calculadoras/imposto-de-renda" className="text-sm text-gray-600 hover:text-emerald-600 dark:text-gray-400 dark:hover:text-emerald-400">
                  Calculadora de Imposto de Renda
                </Link>
              </li>
              <li>
                <Link href="/pt-br/calculadoras/rescisao" className="text-sm text-gray-600 hover:text-emerald-600 dark:text-gray-400 dark:hover:text-emerald-400">
                  Calculadora de Rescisão
                </Link>
              </li>
              <li>
                <Link href="/pt-br/calculadoras/fgts" className="text-sm text-gray-600 hover:text-emerald-600 dark:text-gray-400 dark:hover:text-emerald-400">
                  Calculadora de FGTS
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              Financeiro
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/pt-br/calculadoras/juros-compostos" className="text-sm text-gray-600 hover:text-emerald-600 dark:text-gray-400 dark:hover:text-emerald-400">
                  Calculadora de Juros Compostos
                </Link>
              </li>
              <li>
                <Link href="/pt-br/calculadoras/financiamento" className="text-sm text-gray-600 hover:text-emerald-600 dark:text-gray-400 dark:hover:text-emerald-400">
                  Simulador de Financiamento
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              Sobre
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              CalcFree oferece calculadoras online grátis, rápidas e precisas. Sem necessidade de cadastro.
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
          &copy; {new Date().getFullYear()} CalcFree. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}

import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-900">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              Financial
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/calculators/compound-interest" className="text-sm text-gray-600 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400">
                  Compound Interest Calculator
                </Link>
              </li>
              <li>
                <Link href="/calculators/loan" className="text-sm text-gray-600 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400">
                  Loan Calculator
                </Link>
              </li>
              <li>
                <Link href="/calculators/salary" className="text-sm text-gray-600 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400">
                  Salary Calculator
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              Math &amp; Health
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/calculators/percentage" className="text-sm text-gray-600 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400">
                  Percentage Calculator
                </Link>
              </li>
              <li>
                <Link href="/calculators/bmi" className="text-sm text-gray-600 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400">
                  BMI Calculator
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              About
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              CalcFree provides free, fast, and accurate online calculators. No sign-up required.
            </p>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-200 pt-6 text-center text-sm text-gray-500 dark:border-gray-700 dark:text-gray-400">
          &copy; {new Date().getFullYear()} CalcFree. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

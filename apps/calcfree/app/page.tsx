import Link from 'next/link';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { AdPlaceholder } from './components/AdPlaceholder';

const calculators = [
  {
    title: 'Compound Interest',
    description: 'Calculate how your investments grow over time with compound interest.',
    href: '/calculators/compound-interest',
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
      </svg>
    ),
  },
  {
    title: 'Loan Calculator',
    description: 'Estimate monthly payments, total interest, and view amortization schedules.',
    href: '/calculators/loan',
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 0h.008v.008h-.008V7.5z" />
      </svg>
    ),
  },
  {
    title: 'Percentage Calculator',
    description: 'Find percentages, percentage of a number, and percentage changes.',
    href: '/calculators/percentage',
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.499 8.248h15m-15 7.501h15" />
        <circle cx="8.5" cy="8.25" r="2" />
        <circle cx="15.5" cy="15.75" r="2" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 6L6 18" />
      </svg>
    ),
  },
  {
    title: 'Salary Calculator',
    description: 'Convert between hourly, daily, weekly, biweekly, monthly, and annual salary.',
    href: '/calculators/salary',
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: 'BMI Calculator',
    description: 'Calculate your Body Mass Index and see where you fall on the BMI scale.',
    href: '/calculators/bmi',
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
      </svg>
    ),
  },
];

export default function HomePage() {
  return (
    <>
      <Header />
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'CalcFree — Free Online Calculators',
            url: 'https://calcfree.org',
            description:
              'Free online calculators for finance, health, math, and more. Fast, accurate, no sign-up required.',
            applicationCategory: 'UtilitiesApplication',
            operatingSystem: 'Any',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
          }),
        }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-600 via-primary-700 to-indigo-800 py-20 text-white">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-30"></div>
        <div className="relative mx-auto max-w-4xl px-4 text-center">
          <h1 className="mb-4 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Free Online Calculators
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-primary-100 sm:text-xl">
            Fast, Accurate, No Sign-up &mdash; Financial, math, and health calculators you can trust.
          </p>
        </div>
      </section>

      {/* Ad Banner */}
      <div className="mx-auto max-w-6xl px-4 pt-8">
        <AdPlaceholder format="banner" />
      </div>

      {/* Calculator Grid */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="mb-8 text-center text-2xl font-bold text-gray-900 dark:text-white">
          Choose a Calculator
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {calculators.map((calc, i) => (
            <Link
              key={calc.href}
              href={calc.href}
              className="group calc-card hover:shadow-lg hover:border-primary-300 dark:hover:border-primary-700"
            >
              <div className="mb-4 inline-flex rounded-xl bg-primary-50 p-3 text-primary-600 transition-colors group-hover:bg-primary-100 dark:bg-primary-900/30 dark:text-primary-400 dark:group-hover:bg-primary-900/50">
                {calc.icon}
              </div>
              <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">
                {calc.title}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {calc.description}
              </p>
            </Link>
          ))}

          {/* Ad card in grid */}
          <div className="flex items-center justify-center">
            <AdPlaceholder format="rectangle" className="h-full min-h-[200px]" />
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}

import Link from 'next/link';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import type { Metadata } from 'next';
import { getToolsForLocale, getHomeAlternateUrls } from './i18n/config';
import { getDictionary } from './i18n/dictionaries';
import { toolIcons } from './components/ToolIcons';

export const metadata: Metadata = {
  alternates: {
    canonical: 'https://calcfree.org',
    languages: getHomeAlternateUrls(),
  },
};

const dict = getDictionary('en');
const tools = getToolsForLocale('en');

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
            name: 'CalcFree \u2014 Free Online Calculators',
            url: 'https://calcfree.org',
            description: 'Free online calculators for finance, health, math, and more. Fast, accurate, no sign-up required.',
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

      {/* Calculator Grid */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="mb-8 text-center text-2xl font-bold text-gray-900 dark:text-white">
          Choose a Calculator
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => {
            const card = dict.cards.find((c) => c.id === tool.id);
            if (!card) return null;
            const slug = tool.slugs['en'];
            const Icon = toolIcons[tool.id] || toolIcons['default'];

            return (
              <Link
                key={tool.id}
                href={`/en/${slug}`}
                className="group calc-card hover:shadow-lg hover:border-primary-300 dark:hover:border-primary-700"
              >
                <div className="mb-4 inline-flex rounded-xl bg-primary-50 p-3 text-primary-600 transition-colors group-hover:bg-primary-100 dark:bg-primary-900/30 dark:text-primary-400 dark:group-hover:bg-primary-900/50">
                  <Icon />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">
                  {card.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {card.description}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Editorial Content */}
      <section className="border-t border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-900/50">
        <div className="mx-auto max-w-4xl px-4 py-16">
          <h2 className="mb-4 text-2xl font-bold text-gray-900 dark:text-white">
            Your Go-To Suite of Free Calculators
          </h2>
          <p className="mb-8 text-gray-600 dark:text-gray-300 leading-relaxed">
            CalcFree is a collection of free, browser-based calculators designed for everyday financial, mathematical, and health calculations. Whether you need to estimate compound interest on your savings, calculate a loan payment, convert your salary between different pay periods, or check your BMI, CalcFree has you covered. All our tools run entirely in your browser, which means your data never leaves your device.
          </p>

          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="mb-3 text-lg font-semibold text-gray-900 dark:text-white">
                Why Is CalcFree Free?
              </h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                We believe essential calculation tools should be accessible to everyone. CalcFree is supported by non-intrusive advertising, which allows us to keep every calculator free to use, with no sign-up, no subscriptions, and no hidden fees. We are committed to providing accurate, reliable tools that you can trust for personal and professional use.
              </p>
            </div>
            <div>
              <h3 className="mb-3 text-lg font-semibold text-gray-900 dark:text-white">
                Who Is CalcFree For?
              </h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                CalcFree is for anyone who needs quick, reliable calculations. Students use our percentage and BMI calculators for schoolwork. Professionals rely on our salary converter and loan calculators for financial planning. Investors use the compound interest calculator to project long-term growth. Whatever your need, CalcFree provides instant, accurate results.
              </p>
            </div>
          </div>

          {/* Privacy banner */}
          <div className="mt-10 rounded-xl bg-primary-50 p-6 dark:bg-primary-900/20">
            <div className="flex items-start gap-4">
              <div className="mt-0.5 flex-shrink-0 rounded-lg bg-primary-100 p-2 dark:bg-primary-800/40">
                <svg className="h-6 w-6 text-primary-600 dark:text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  Your Privacy Matters
                </h3>
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
                  All calculations happen in your browser. We never collect, store, or transmit your personal data. Your numbers stay on your device.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="mx-auto max-w-5xl px-4 py-16">
        <h2 className="mb-10 text-center text-2xl font-bold text-gray-900 dark:text-white">
          How It Works
        </h2>
        <div className="grid gap-8 md:grid-cols-3">
          {[
            { title: 'Choose a Calculator', description: 'Browse our collection of free calculators and select the one that fits your needs.' },
            { title: 'Enter Your Values', description: 'Fill in the required fields with your numbers. Each calculator provides clear labels and guidance.' },
            { title: 'Get Instant Results', description: 'Results are calculated instantly in your browser. Copy, share, or adjust your inputs to explore different scenarios.' },
          ].map((step, i) => (
            <div key={i} className="text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary-100 text-primary-700 text-xl font-bold dark:bg-primary-900/30 dark:text-primary-400">
                {i + 1}
              </div>
              <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">
                {step.title}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-900/50">
        <div className="mx-auto max-w-3xl px-4 py-16">
          <h2 className="mb-8 text-center text-2xl font-bold text-gray-900 dark:text-white">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            {[
              { q: 'Is CalcFree really free?', a: 'Yes, CalcFree is 100% free to use. We are supported by non-intrusive advertising, so you never have to pay, sign up, or create an account.' },
              { q: 'Are the calculations accurate?', a: 'Yes. Our calculators use standard mathematical formulas and are regularly tested for accuracy. However, results are for informational purposes and should not replace professional financial or medical advice.' },
              { q: 'Do you store my data?', a: 'No. All calculations happen entirely in your browser. We never collect, store, or transmit any of your personal data or calculation inputs.' },
              { q: 'What calculators are available?', a: 'CalcFree offers calculators for compound interest, loans, percentages, salary conversions, BMI, and more. We are constantly adding new tools to help with everyday calculations.' },
              { q: 'Do I need to install anything?', a: 'No. CalcFree works directly in your web browser on any device. There is nothing to download or install.' },
            ].map((faq, i) => (
              <details key={i} className="group rounded-lg border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
                <summary className="flex cursor-pointer items-center justify-between font-semibold text-gray-900 dark:text-white">
                  {faq.q}
                  <svg className="h-5 w-5 shrink-0 text-gray-500 transition-transform group-open:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <p className="mt-3 text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

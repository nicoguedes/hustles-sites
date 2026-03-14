import Link from 'next/link';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { getToolsForLocale } from './i18n/config';
import { getDictionary } from './i18n/dictionaries';
import { toolIcons } from './components/ToolIcons';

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
      <Footer />
    </>
  );
}

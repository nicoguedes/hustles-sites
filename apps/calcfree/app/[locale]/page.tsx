import Link from 'next/link';
import { type Locale, localeConfig, getToolsForLocale } from '../i18n/config';
import { getDictionary } from '../i18n/dictionaries';
import { toolIcons } from '../components/ToolIcons';

export default async function LocaleHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;
  const dict = getDictionary(locale);
  const cfg = localeConfig[locale];
  const tools = getToolsForLocale(locale);

  return (
    <>
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: dict.home.jsonLdName,
            url: `https://calcfree.org/${locale}`,
            description: dict.home.description,
            applicationCategory: 'UtilitiesApplication',
            operatingSystem: 'Any',
            inLanguage: cfg.lang,
            offers: { '@type': 'Offer', price: '0', priceCurrency: cfg.currency },
          }),
        }}
      />

      {/* Hero */}
      <section className={`relative overflow-hidden bg-gradient-to-br ${cfg.heroGradient} py-20 text-white`}>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-30"></div>
        <div className="relative mx-auto max-w-4xl px-4 text-center">
          <h1 className="animate-fade-in-up mb-4 font-display text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            {dict.home.heroTitle}
          </h1>
          <p className={`animate-fade-in-up delay-200 mx-auto max-w-2xl text-lg sm:text-xl ${cfg.accentColor === 'emerald' ? 'text-emerald-100' : 'text-primary-100'}`}>
            {dict.home.heroSubtitle}
          </p>
        </div>
      </section>

      {/* Calculator Grid */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="mb-8 text-center text-2xl font-bold text-gray-900 dark:text-white">
          {dict.home.chooseCalculator}
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool, index) => {
            const card = dict.cards.find((c) => c.id === tool.id);
            if (!card) return null;
            const slug = tool.slugs[locale];
            const Icon = toolIcons[tool.id] || toolIcons['default'];
            const accent = cfg.accentColor;
            const delayClass = ['delay-100', 'delay-200', 'delay-300', 'delay-400', 'delay-500'][index % 5];

            return (
              <Link
                key={tool.id}
                href={`/${locale}/${slug}`}
                className={`group calc-card animate-fade-in-scale ${delayClass} hover:scale-[1.03] hover:shadow-xl hover:shadow-primary-500/10 hover:border-primary-300 dark:hover:border-primary-700 transition-all duration-300`}
              >
                <div className={`mb-4 inline-flex rounded-xl bg-${accent}-50 p-3 text-${accent}-600 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 group-hover:bg-${accent}-100 dark:bg-${accent}-900/30 dark:text-${accent}-400 dark:group-hover:bg-${accent}-900/50`}>
                  <Icon />
                </div>
                <h3 className="mb-2 font-display text-lg font-semibold text-gray-900 dark:text-white">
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
    </>
  );
}

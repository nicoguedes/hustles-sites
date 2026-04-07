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

      {/* Editorial Content */}
      <section className="border-t border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-900/50">
        <div className="mx-auto max-w-4xl px-4 py-16">
          <h2 className="mb-4 text-2xl font-bold text-gray-900 dark:text-white">
            {dict.home.editorialTitle}
          </h2>
          <p className="mb-8 text-gray-600 dark:text-gray-300 leading-relaxed">
            {dict.home.editorialText}
          </p>

          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="mb-3 text-lg font-semibold text-gray-900 dark:text-white">
                {dict.home.whyFreeTitle}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                {dict.home.whyFreeText}
              </p>
            </div>
            <div>
              <h3 className="mb-3 text-lg font-semibold text-gray-900 dark:text-white">
                {dict.home.whoTitle}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                {dict.home.whoText}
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
                  {dict.home.privacyBannerTitle}
                </h3>
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
                  {dict.home.privacyBannerText}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="mx-auto max-w-5xl px-4 py-16">
        <h2 className="mb-10 text-center text-2xl font-bold text-gray-900 dark:text-white">
          {dict.home.howItWorksTitle}
        </h2>
        <div className="grid gap-8 md:grid-cols-3">
          {dict.home.howItWorksSteps.map((step, i) => (
            <div key={i} className="text-center">
              <div className={`mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-${cfg.accentColor}-100 text-${cfg.accentColor}-700 text-xl font-bold dark:bg-${cfg.accentColor}-900/30 dark:text-${cfg.accentColor}-400`}>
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
            {dict.home.faqTitle}
          </h2>
          <div className="space-y-6">
            {dict.home.faqs.map((faq, i) => (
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
    </>
  );
}

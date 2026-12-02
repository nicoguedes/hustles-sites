import type { Metadata } from 'next';
import { locales, localeConfig, getPageAlternateUrls, type Locale } from '../../i18n/config';
import { getDictionary } from '../../i18n/dictionaries';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;
  const cfg = localeConfig[locale];
  const dict = getDictionary(locale);

  const title = dict.pages.terms.metaTitle;
  const description = dict.pages.terms.metaDescription;

  return {
    title,
    description,
    openGraph: {
      title: `${title} | ${cfg.siteName}`,
      description,
      url: `https://calcfree.org/${locale}/terms`,
      locale: cfg.ogLocale,
    },
    alternates: {
      canonical: `https://calcfree.org/${locale}/terms`,
      languages: getPageAlternateUrls('terms'),
    },
  };
}

export default async function TermsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;
  const dict = getDictionary(locale);
  const t = dict.pages.terms;

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="mb-2 text-3xl font-bold text-gray-900 dark:text-white">
        {t.title}
      </h1>
      <p className="mb-8 text-sm text-gray-500 dark:text-gray-400">
        {t.lastUpdated}
      </p>

      <div className="space-y-8 text-gray-600 dark:text-gray-300">
        <section>
          <p className="text-lg">{t.intro}</p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-white">{t.useTitle}</h2>
          <p>{t.useText}</p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-white">{t.accuracyTitle}</h2>
          <p>{t.accuracyText}</p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-white">{t.disclaimerTitle}</h2>
          <p>{t.disclaimerText}</p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-white">{t.ipTitle}</h2>
          <p>{t.ipText}</p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-white">{t.limitationTitle}</h2>
          <p>{t.limitationText}</p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-white">{t.changesTitle}</h2>
          <p>{t.changesText}</p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-white">{t.contactTitle}</h2>
          <p>{t.contactText}</p>
          <p className="mt-2">
            <a href="mailto:contato@calcfree.org" className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300">
              contato@calcfree.org
            </a>
          </p>
        </section>
      </div>
    </div>
  );
}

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

  const title = dict.pages.about.metaTitle;
  const description = dict.pages.about.metaDescription;

  return {
    title,
    description,
    openGraph: {
      title: `${title} | ${cfg.siteName}`,
      description,
      url: `https://calcfree.org/${locale}/about`,
      locale: cfg.ogLocale,
    },
    alternates: {
      canonical: `https://calcfree.org/${locale}/about`,
      languages: getPageAlternateUrls('about'),
    },
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;
  const dict = getDictionary(locale);
  const t = dict.pages.about;

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="mb-6 text-3xl font-bold text-gray-900 dark:text-white">
        {t.title}
      </h1>

      <div className="prose prose-gray max-w-none dark:prose-invert">
        <p className="text-lg text-gray-600 dark:text-gray-300">
          {t.intro}
        </p>

        <h2 className="mt-8 text-2xl font-semibold text-gray-900 dark:text-white">
          {t.missionTitle}
        </h2>
        <p className="text-gray-600 dark:text-gray-300">
          {t.missionText}
        </p>

        <h2 className="mt-8 text-2xl font-semibold text-gray-900 dark:text-white">
          {t.whatWeOfferTitle}
        </h2>
        <p className="text-gray-600 dark:text-gray-300">
          {t.whatWeOfferText}
        </p>
        <ul className="mt-4 space-y-2 text-gray-600 dark:text-gray-300">
          {t.features.map((feature, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="mt-1 text-primary-600 dark:text-primary-400">&#10003;</span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <h2 className="mt-8 text-2xl font-semibold text-gray-900 dark:text-white">
          {t.privacyTitle}
        </h2>
        <p className="text-gray-600 dark:text-gray-300">
          {t.privacyText}
        </p>

        <h2 className="mt-8 text-2xl font-semibold text-gray-900 dark:text-white">
          {t.contactTitle}
        </h2>
        <p className="text-gray-600 dark:text-gray-300">
          {t.contactText}
        </p>
        <p className="mt-2">
          <a href="mailto:contato@calcfree.org" className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300">
            contato@calcfree.org
          </a>
        </p>
      </div>
    </div>
  );
}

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

  const title = dict.pages.privacy.metaTitle;
  const description = dict.pages.privacy.metaDescription;

  return {
    title,
    description,
    openGraph: {
      title: `${title} | ${cfg.siteName}`,
      description,
      url: `https://calcfree.org/${locale}/privacy`,
      locale: cfg.ogLocale,
    },
    alternates: {
      canonical: `https://calcfree.org/${locale}/privacy`,
      languages: getPageAlternateUrls('privacy'),
    },
  };
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;
  const dict = getDictionary(locale);
  const t = dict.pages.privacy;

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
          <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-white">{t.dataCollectionTitle}</h2>
          <p>{t.dataCollectionText}</p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-white">{t.clientSideTitle}</h2>
          <p>{t.clientSideText}</p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-white">{t.cookiesTitle}</h2>
          <p>{t.cookiesText}</p>
          <ul className="mt-3 list-disc space-y-1 pl-6">
            {t.cookiesList.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-white">{t.adsenseTitle}</h2>
          <p>{t.adsenseText}</p>
          <p className="mt-2">
            {t.adsenseOptOut}{' '}
            <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300">
              Google Ads Settings
            </a>.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-white">{t.thirdPartyTitle}</h2>
          <p>{t.thirdPartyText}</p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-white">{t.childrenTitle}</h2>
          <p>{t.childrenText}</p>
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

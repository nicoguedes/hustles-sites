import type { Metadata } from 'next';
import { locales, localeConfig, getToolsForLocale, getHomeAlternateUrls, type Locale } from '../i18n/config';
import { getDictionary } from '../i18n/dictionaries';
import { LocaleHeader } from '../components/LocaleHeader';
import { LocaleFooter } from '../components/LocaleFooter';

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

  return {
    title: {
      default: dict.home.title,
      template: `%s | ${cfg.siteName}`,
    },
    description: dict.home.description,
    openGraph: {
      title: dict.home.title,
      description: dict.home.description,
      url: `https://calcfree.org/${locale}`,
      siteName: cfg.siteName,
      locale: cfg.ogLocale,
      type: 'website',
      images: [{ url: 'https://calcfree.org/og-image.jpg', width: 1200, height: 630, alt: dict.home.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: dict.home.title,
      description: dict.home.description,
      images: ['https://calcfree.org/og-image.jpg'],
    },
    alternates: {
      canonical: `https://calcfree.org/${locale}`,
      languages: getHomeAlternateUrls(),
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;
  const dict = getDictionary(locale);
  const tools = getToolsForLocale(locale);

  return (
    <div lang={localeConfig[locale].lang}>
      <LocaleHeader locale={locale} dict={dict} tools={tools} />
      <main className="flex-1">{children}</main>
      <LocaleFooter locale={locale} dict={dict} tools={tools} />
    </div>
  );
}

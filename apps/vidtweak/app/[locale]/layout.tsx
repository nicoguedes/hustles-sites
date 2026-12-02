import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { locales, localeConfig, tools, pages, type Locale } from '../i18n/config';
import { getDictionary } from '../i18n/dictionaries';
import LocaleHeader from './LocaleHeader';
import HtmlShell from '../components/HtmlShell';
import { homeAlternates, ogLocales } from '../i18n/seo';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

interface Props {
  children: React.ReactNode;
  params: { locale: string };
}

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const locale = params.locale as Locale;
  if (!locales.includes(locale)) return {};

  const dict = getDictionary(locale);

  return {
    title: {
      absolute: dict.site.title,
      template: `%s | VidTweak`,
    },
    description: dict.site.description,
    metadataBase: new URL('https://vidtweak.com'),
    robots: { index: true, follow: true },
    icons: { icon: '/favicon.svg' },
    other: {
      'google-adsense-account': 'ca-pub-5145090180776915',
    },
    openGraph: {
      title: dict.site.title,
      description: dict.site.description,
      url: `https://vidtweak.com/${locale}`,
      siteName: 'VidTweak',
      type: 'website',
      locale: ogLocales[locale],
      images: [{ url: 'https://vidtweak.com/og-image.jpg', width: 1200, height: 630, alt: dict.site.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: dict.site.title,
      description: dict.site.description,
      images: ['https://vidtweak.com/og-image.jpg'],
    },
    alternates: homeAlternates(locale),
  };
}

export default function LocaleLayout({ children, params }: Props) {
  const locale = params.locale as Locale;
  if (!locales.includes(locale)) {
    notFound();
  }

  const dict = getDictionary(locale);

  const navTools = tools.map((tool) => ({
    name: dict.tools[tool.id]?.title || tool.id,
    href: `/${locale}/${tool.slugs[locale]}`,
  }));

  const editingTools = tools.filter(t => ['compress', 'trim', 'resize', 'crop', 'speed', 'rotate', 'filters', 'merge'].includes(t.id));
  const convertExtractTools = tools.filter(t => ['convert', 'video-to-gif', 'video-to-mp3', 'extract-audio', 'remove-audio', 'add-music'].includes(t.id));

  return (
    <HtmlShell lang={localeConfig[locale].lang}>
      <LocaleHeader
        locale={locale}
        tools={navTools}
        locales={locales as unknown as string[]}
        localeConfig={localeConfig}
      />
      <main className="flex-1">{children}</main>
      <footer className="border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-violet-500 flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m15.75 10.5 4.72-4.72a.75.75 0 0 1 1.28.53v11.38a.75.75 0 0 1-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25h-9A2.25 2.25 0 0 0 2.25 7.5v9a2.25 2.25 0 0 0 2.25 2.25Z" />
                  </svg>
                </div>
                <span className="text-lg font-bold bg-gradient-to-r from-brand-500 to-violet-500 bg-clip-text text-transparent">
                  VidTweak
                </span>
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400 max-w-xs">
                {dict.site.description}
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-4">{dict.site.editTools}</h3>
              <ul className="space-y-2">
                {editingTools.map((tool) => (
                  <li key={tool.id}>
                    <Link href={`/${locale}/${tool.slugs[locale]}`} className="text-sm text-gray-500 dark:text-gray-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                      {dict.tools[tool.id]?.title || tool.id}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-4">{dict.site.convertTools}</h3>
              <ul className="space-y-2">
                {convertExtractTools.map((tool) => (
                  <li key={tool.id}>
                    <Link href={`/${locale}/${tool.slugs[locale]}`} className="text-sm text-gray-500 dark:text-gray-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                      {dict.tools[tool.id]?.title || tool.id}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-4">{dict.site.footerLegal}</h3>
              <ul className="space-y-2">
                {pages.map((page) => (
                  <li key={page.id}>
                    <Link href={`/${locale}/${page.slugs[locale]}`} className="text-sm text-gray-500 dark:text-gray-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                      {page.id === 'about' ? dict.site.footerAbout : page.id === 'privacy' ? dict.site.footerPrivacy : dict.site.footerTerms}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-400 dark:text-gray-500">
              &copy; {new Date().getFullYear()} {dict.site.copyright}
            </p>
            <div className="flex items-center gap-2 text-sm text-gray-400 dark:text-gray-500">
              <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 1a4.5 4.5 0 00-4.5 4.5V9H5a2 2 0 00-2 2v6a2 2 0 002 2h10a2 2 0 002-2v-6a2 2 0 00-2-2h-.5V5.5A4.5 4.5 0 0010 1zm3 8V5.5a3 3 0 10-6 0V9h6z" clipRule="evenodd" />
              </svg>
              {dict.site.privacyFooter}
            </div>
          </div>
        </div>
      </footer>
    </HtmlShell>
  );
}

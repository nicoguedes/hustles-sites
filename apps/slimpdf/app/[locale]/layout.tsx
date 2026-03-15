import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { locales, localeConfig, tools, type Locale } from '../i18n/config';
import { getDictionary } from '../i18n/dictionaries';
import LocaleHeader from './LocaleHeader';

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
  const config = localeConfig[locale];

  const alternates: Record<string, string> = {};
  for (const loc of locales) {
    alternates[localeConfig[loc].lang] = `https://slimpdf.org/${loc}`;
  }

  return {
    title: {
      default: dict.site.title,
      template: `%s | SlimPDF`,
    },
    description: dict.site.description,
    openGraph: {
      title: dict.site.title,
      description: dict.site.description,
      url: `https://slimpdf.org/${locale}`,
      siteName: 'SlimPDF',
      type: 'website',
      locale: config.lang.replace('-', '_'),
      images: [{ url: 'https://slimpdf.org/og-image.jpg', width: 1200, height: 630, alt: dict.site.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: dict.site.title,
      description: dict.site.description,
      images: ['https://slimpdf.org/og-image.jpg'],
    },
    alternates: {
      languages: alternates,
    },
  };
}

export default function LocaleLayout({ children, params }: Props) {
  const locale = params.locale as Locale;
  if (!locales.includes(locale)) {
    notFound();
  }

  const dict = getDictionary(locale);
  const config = localeConfig[locale];

  const navTools = tools.map((tool) => ({
    name: dict.tools[tool.id as keyof typeof dict.tools].title,
    href: `/${locale}/${tool.slugs[locale]}`,
  }));

  return (
    <>
      <LocaleHeader
        locale={locale}
        tools={navTools}
        locales={locales as unknown as string[]}
        localeConfig={localeConfig}
      />
      <main className="flex-1">{children}</main>
      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-red-500 flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                  </svg>
                </div>
                <span className="text-lg font-bold bg-gradient-to-r from-brand-500 to-red-500 bg-clip-text text-transparent">
                  SlimPDF
                </span>
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400 max-w-xs">
                {dict.site.description}
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-4">{dict.site.pdfTools}</h3>
              <ul className="space-y-2">
                {tools.filter(t => t.id.includes('pdf')).map((tool) => (
                  <li key={tool.id}>
                    <Link href={`/${locale}/${tool.slugs[locale]}`} className="text-sm text-gray-500 dark:text-gray-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                      {dict.tools[tool.id as keyof typeof dict.tools].title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-4">{dict.site.imageTools}</h3>
              <ul className="space-y-2">
                {tools.filter(t => t.id.includes('image')).map((tool) => (
                  <li key={tool.id}>
                    <Link href={`/${locale}/${tool.slugs[locale]}`} className="text-sm text-gray-500 dark:text-gray-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                      {dict.tools[tool.id as keyof typeof dict.tools].title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-4">Our Sites</h3>
              <ul className="space-y-2">
                <li>
                  <a href="https://calcfree.org" target="_blank" rel="noopener" className="text-sm text-gray-500 dark:text-gray-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                    CalcFree — Free Online Calculators
                  </a>
                </li>
                <li>
                  <a href="https://geradorfacil.com" target="_blank" rel="noopener" className="text-sm text-gray-500 dark:text-gray-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                    GeradorFacil — Free Online Generators
                  </a>
                </li>
                <li>
                  <a href="https://calculepro.com.br" target="_blank" rel="noopener" className="text-sm text-gray-500 dark:text-gray-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                    CalculePro — Brazilian Work Calculators
                  </a>
                </li>
                <li>
                  <a href="https://custokm.com.br" target="_blank" rel="noopener" className="text-sm text-gray-500 dark:text-gray-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                    CustoKm — Ride-Share Driver Calculator
                  </a>
                </li>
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
    </>
  );
}

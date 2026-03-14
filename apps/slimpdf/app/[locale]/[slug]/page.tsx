import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { locales, localeConfig, findToolBySlug, getAllStaticParams, type Locale } from '../../i18n/config';
import { getDictionary } from '../../i18n/dictionaries';
import CompressPDF from '../../components/tools/CompressPDF';
import MergePDF from '../../components/tools/MergePDF';
import CompressImage from '../../components/tools/CompressImage';
import ResizeImage from '../../components/tools/ResizeImage';
import ConvertImage from '../../components/tools/ConvertImage';

export function generateStaticParams() {
  return getAllStaticParams();
}

interface PageProps {
  params: { locale: string; slug: string };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = params.locale as Locale;
  if (!locales.includes(locale)) return {};

  const tool = findToolBySlug(locale, params.slug);
  if (!tool) return {};

  const dict = getDictionary(locale);
  const toolT = dict.tools[tool.id as keyof typeof dict.tools];

  const alternates: Record<string, string> = {};
  for (const loc of locales) {
    alternates[localeConfig[loc].lang] = `https://slimpdf.org/${loc}/${tool.slugs[loc]}`;
  }

  return {
    title: toolT.metaTitle,
    description: toolT.metaDescription,
    keywords: toolT.metaKeywords,
    openGraph: {
      title: toolT.metaTitle,
      description: toolT.metaDescription,
      url: `https://slimpdf.org/${locale}/${tool.slugs[locale]}`,
      siteName: 'SlimPDF',
      type: 'website',
      locale: localeConfig[locale].lang.replace('-', '_'),
      images: [{ url: '/og-image.png' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: toolT.metaTitle,
      description: toolT.metaDescription,
      images: ['/og-image.png'],
    },
    alternates: {
      languages: alternates,
    },
  };
}

export default function ToolPage({ params }: PageProps) {
  const locale = params.locale as Locale;
  if (!locales.includes(locale)) notFound();

  const tool = findToolBySlug(locale, params.slug);
  if (!tool) notFound();

  const dict = getDictionary(locale);

  switch (tool.id) {
    case 'compress-pdf':
      return <CompressPDF locale={locale} t={dict.tools['compress-pdf']} />;
    case 'merge-pdf':
      return <MergePDF locale={locale} t={dict.tools['merge-pdf']} />;
    case 'compress-image':
      return <CompressImage locale={locale} t={dict.tools['compress-image']} />;
    case 'resize-image':
      return <ResizeImage locale={locale} t={dict.tools['resize-image']} />;
    case 'convert-image':
      return <ConvertImage locale={locale} t={dict.tools['convert-image']} />;
    default:
      notFound();
  }
}

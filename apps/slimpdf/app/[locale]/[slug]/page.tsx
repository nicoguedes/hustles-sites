import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { locales, localeConfig, findToolBySlug, findPageBySlug, getAllStaticParams, pages, type Locale } from '../../i18n/config';
import { getDictionary } from '../../i18n/dictionaries';
import CompressPDF from '../../components/tools/CompressPDF';
import MergePDF from '../../components/tools/MergePDF';
import CompressImage from '../../components/tools/CompressImage';
import ResizeImage from '../../components/tools/ResizeImage';
import ConvertImage from '../../components/tools/ConvertImage';
import PolicyPage from '../../components/PolicyPage';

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
  if (tool) {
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
        images: [{ url: '/og-image.jpg' }],
      },
      twitter: {
        card: 'summary_large_image',
        title: toolT.metaTitle,
        description: toolT.metaDescription,
        images: ['/og-image.jpg'],
      },
      alternates: {
        languages: alternates,
      },
    };
  }

  const page = findPageBySlug(locale, params.slug);
  if (page) {
    const dict = getDictionary(locale);
    const pageT = dict.pages[page.id as keyof typeof dict.pages];

    const alternates: Record<string, string> = {};
    for (const loc of locales) {
      alternates[localeConfig[loc].lang] = `https://slimpdf.org/${loc}/${page.slugs[loc]}`;
    }

    return {
      title: pageT.metaTitle,
      description: pageT.metaDescription,
      keywords: pageT.metaKeywords,
      openGraph: {
        title: pageT.metaTitle,
        description: pageT.metaDescription,
        url: `https://slimpdf.org/${locale}/${page.slugs[locale]}`,
        siteName: 'SlimPDF',
        type: 'website',
        locale: localeConfig[locale].lang.replace('-', '_'),
        images: [{ url: '/og-image.jpg' }],
      },
      twitter: {
        card: 'summary_large_image',
        title: pageT.metaTitle,
        description: pageT.metaDescription,
        images: ['/og-image.jpg'],
      },
      alternates: {
        languages: alternates,
      },
    };
  }

  return {};
}

export default function SlugPage({ params }: PageProps) {
  const locale = params.locale as Locale;
  if (!locales.includes(locale)) notFound();

  const tool = findToolBySlug(locale, params.slug);
  if (tool) {
    const dict = getDictionary(locale);

    switch (tool.id) {
      case 'compress-pdf':
        return <CompressPDF locale={locale} t={dict.tools['compress-pdf']} editorial={dict.editorial['compress-pdf']} />;
      case 'merge-pdf':
        return <MergePDF locale={locale} t={dict.tools['merge-pdf']} editorial={dict.editorial['merge-pdf']} />;
      case 'compress-image':
        return <CompressImage locale={locale} t={dict.tools['compress-image']} editorial={dict.editorial['compress-image']} />;
      case 'resize-image':
        return <ResizeImage locale={locale} t={dict.tools['resize-image']} editorial={dict.editorial['resize-image']} />;
      case 'convert-image':
        return <ConvertImage locale={locale} t={dict.tools['convert-image']} editorial={dict.editorial['convert-image']} />;
      default:
        notFound();
    }
  }

  const page = findPageBySlug(locale, params.slug);
  if (page) {
    const dict = getDictionary(locale);
    const pageT = dict.pages[page.id as keyof typeof dict.pages];
    return <PolicyPage title={pageT.title} content={pageT.content} />;
  }

  notFound();
}

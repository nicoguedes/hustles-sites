import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { locales, localeConfig, findToolBySlug, findPageBySlug, getAllStaticParams, pages, type Locale } from '../../i18n/config';
import { getDictionary, type ToolEditorialContent } from '../../i18n/dictionaries';
import CompressPDF from '../../components/tools/CompressPDF';
import MergePDF from '../../components/tools/MergePDF';
import CompressImage from '../../components/tools/CompressImage';
import ResizeImage from '../../components/tools/ResizeImage';
import ConvertImage from '../../components/tools/ConvertImage';
import SplitPDF from '../../components/tools/SplitPDF';
import RotatePDF from '../../components/tools/RotatePDF';
import DeletePages from '../../components/tools/DeletePages';
import OrganizePages from '../../components/tools/OrganizePages';
import WatermarkPDF from '../../components/tools/WatermarkPDF';
import CropPDF from '../../components/tools/CropPDF';
import SignPDF from '../../components/tools/SignPDF';
import PDFToImages from '../../components/tools/PDFToImages';
import ImagesToPDF from '../../components/tools/ImagesToPDF';
import ProtectPDF from '../../components/tools/ProtectPDF';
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

    const ed = (id: string) => dict.editorial[id] as ToolEditorialContent;

    switch (tool.id) {
      case 'compress-pdf':
        return <CompressPDF locale={locale} t={dict.tools['compress-pdf']} editorial={ed('compress-pdf')} />;
      case 'merge-pdf':
        return <MergePDF locale={locale} t={dict.tools['merge-pdf']} editorial={ed('merge-pdf')} />;
      case 'compress-image':
        return <CompressImage locale={locale} t={dict.tools['compress-image']} editorial={ed('compress-image')} />;
      case 'resize-image':
        return <ResizeImage locale={locale} t={dict.tools['resize-image']} editorial={ed('resize-image')} />;
      case 'convert-image':
        return <ConvertImage locale={locale} t={dict.tools['convert-image']} editorial={ed('convert-image')} />;
      case 'split-pdf':
        return <SplitPDF locale={locale} t={dict.tools['split-pdf']} editorial={ed('split-pdf')} />;
      case 'rotate-pdf':
        return <RotatePDF locale={locale} t={dict.tools['rotate-pdf']} editorial={ed('rotate-pdf')} />;
      case 'delete-pages':
        return <DeletePages locale={locale} t={dict.tools['delete-pages']} editorial={ed('delete-pages')} />;
      case 'organize-pdf':
        return <OrganizePages locale={locale} t={dict.tools['organize-pdf']} editorial={ed('organize-pdf')} />;
      case 'watermark-pdf':
        return <WatermarkPDF locale={locale} t={dict.tools['watermark-pdf']} editorial={ed('watermark-pdf')} />;
      case 'crop-pdf':
        return <CropPDF locale={locale} t={dict.tools['crop-pdf']} editorial={ed('crop-pdf')} />;
      case 'sign-pdf':
        return <SignPDF locale={locale} t={dict.tools['sign-pdf']} editorial={ed('sign-pdf')} />;
      case 'pdf-to-images':
        return <PDFToImages locale={locale} t={dict.tools['pdf-to-images']} editorial={ed('pdf-to-images')} />;
      case 'images-to-pdf':
        return <ImagesToPDF locale={locale} t={dict.tools['images-to-pdf']} editorial={ed('images-to-pdf')} />;
      case 'protect-pdf':
        return <ProtectPDF locale={locale} t={dict.tools['protect-pdf']} editorial={ed('protect-pdf')} />;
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

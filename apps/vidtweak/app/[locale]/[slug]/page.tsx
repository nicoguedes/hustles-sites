import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import dynamic from 'next/dynamic';
import { locales, localeConfig, findToolBySlug, getAllStaticParams, type Locale } from '../../i18n/config';
import { getDictionary } from '../../i18n/dictionaries';

const CompressVideo = dynamic(() => import('../../components/tools/CompressVideo'), { ssr: false });
const ConvertVideo = dynamic(() => import('../../components/tools/ConvertVideo'), { ssr: false });
const MergeVideo = dynamic(() => import('../../components/tools/MergeVideo'), { ssr: false });
const TrimVideo = dynamic(() => import('../../components/tools/TrimVideo'), { ssr: false });
const ResizeVideo = dynamic(() => import('../../components/tools/ResizeVideo'), { ssr: false });
const CropVideo = dynamic(() => import('../../components/tools/CropVideo'), { ssr: false });
const SpeedVideo = dynamic(() => import('../../components/tools/SpeedVideo'), { ssr: false });
const RotateVideo = dynamic(() => import('../../components/tools/RotateVideo'), { ssr: false });
const VideoToGif = dynamic(() => import('../../components/tools/VideoToGif'), { ssr: false });
const ExtractAudio = dynamic(() => import('../../components/tools/ExtractAudio'), { ssr: false });
const RemoveAudio = dynamic(() => import('../../components/tools/RemoveAudio'), { ssr: false });
const AddMusic = dynamic(() => import('../../components/tools/AddMusic'), { ssr: false });
const VideoFilters = dynamic(() => import('../../components/tools/VideoFilters'), { ssr: false });
const VideoToMp3 = dynamic(() => import('../../components/tools/VideoToMp3'), { ssr: false });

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
  const toolT = dict.tools[tool.id];
  if (!toolT) return {};

  const alternates: Record<string, string> = {};
  for (const loc of locales) {
    alternates[localeConfig[loc].lang] = `https://vidtweak.com/${loc}/${tool.slugs[loc]}`;
  }

  return {
    title: toolT.metaTitle,
    description: toolT.metaDescription,
    keywords: toolT.metaKeywords,
    openGraph: {
      title: toolT.metaTitle,
      description: toolT.metaDescription,
      url: `https://vidtweak.com/${locale}/${tool.slugs[locale]}`,
      siteName: 'VidTweak',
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
  const t = dict.tools[tool.id];
  if (!t) notFound();

  switch (tool.id) {
    case 'compress':
      return <CompressVideo locale={locale} t={t} />;
    case 'convert':
      return <ConvertVideo locale={locale} t={t} />;
    case 'merge':
      return <MergeVideo locale={locale} t={t} />;
    case 'trim':
      return <TrimVideo locale={locale} t={t} />;
    case 'resize':
      return <ResizeVideo locale={locale} t={t} />;
    case 'crop':
      return <CropVideo locale={locale} t={t} />;
    case 'speed':
      return <SpeedVideo locale={locale} t={t} />;
    case 'rotate':
      return <RotateVideo locale={locale} t={t} />;
    case 'video-to-gif':
      return <VideoToGif locale={locale} t={t} />;
    case 'extract-audio':
      return <ExtractAudio locale={locale} t={t} />;
    case 'remove-audio':
      return <RemoveAudio locale={locale} t={t} />;
    case 'add-music':
      return <AddMusic locale={locale} t={t} />;
    case 'filters':
      return <VideoFilters locale={locale} t={t} />;
    case 'video-to-mp3':
      return <VideoToMp3 locale={locale} t={t} />;
    default:
      notFound();
  }
}

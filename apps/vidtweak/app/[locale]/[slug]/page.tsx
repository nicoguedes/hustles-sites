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

const toolComponentMap: Record<string, React.ComponentType<{ locale: string; t: any }>> = {
  compress: CompressVideo,
  convert: ConvertVideo,
  merge: MergeVideo,
  trim: TrimVideo,
  resize: ResizeVideo,
  crop: CropVideo,
  speed: SpeedVideo,
  rotate: RotateVideo,
  'video-to-gif': VideoToGif,
  'extract-audio': ExtractAudio,
  'remove-audio': RemoveAudio,
  'add-music': AddMusic,
  filters: VideoFilters,
  'video-to-mp3': VideoToMp3,
};

export default function ToolPage({ params }: PageProps) {
  const locale = params.locale as Locale;
  if (!locales.includes(locale)) notFound();

  const tool = findToolBySlug(locale, params.slug);
  if (!tool) notFound();

  const dict = getDictionary(locale);
  const t = dict.tools[tool.id];
  if (!t) notFound();

  const ToolComponent = toolComponentMap[tool.id];
  if (!ToolComponent) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: t.title,
    description: t.description,
    url: `https://vidtweak.com/${locale}/${tool.slugs[locale]}`,
    applicationCategory: 'MultimediaApplication',
    operatingSystem: 'Any',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Server-rendered SEO content — visible to crawlers */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="max-w-3xl mx-auto text-center mb-10">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white">
          {t.title}
        </h1>
        <p className="mt-3 text-lg text-gray-600 dark:text-gray-400">{t.description}</p>
      </div>

      {/* Client-rendered interactive tool */}
      <div className="max-w-3xl mx-auto">
        <ToolComponent locale={locale} t={t} />
      </div>
    </div>
  );
}

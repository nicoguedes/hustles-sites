import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import dynamic from 'next/dynamic';
import { locales, findToolBySlug, findPageBySlug, getAllStaticParams, type Locale } from '../../i18n/config';
import { getDictionary } from '../../i18n/dictionaries';
import { buildAlternates, ogLocales } from '../../i18n/seo';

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

  const dict = getDictionary(locale);

  // Check if this is a static page (privacy, terms, about)
  const page = findPageBySlug(locale, params.slug);
  if (page) {
    const pageT = dict.pages[page.id];
    if (!pageT) return {};
    // Same as tool pages: avoid "| VidTweak | VidTweak" when the title already has the brand.
    const pageTitle = pageT.metaTitle.includes('VidTweak') ? pageT.metaTitle : `${pageT.metaTitle} | VidTweak`;

    return {
      title: { absolute: pageTitle },
      description: pageT.metaDescription,
      openGraph: {
        title: pageTitle,
        description: pageT.metaDescription,
        url: `https://vidtweak.com/${locale}/${page.slugs[locale]}`,
        siteName: 'VidTweak',
        type: 'website',
        locale: ogLocales[locale],
        images: [{ url: '/og-image.jpg' }],
      },
      alternates: buildAlternates(locale, (loc) => page.slugs[loc]),
    };
  }

  // Otherwise it's a tool page
  const tool = findToolBySlug(locale, params.slug);
  if (!tool) return {};

  const toolT = dict.tools[tool.id];
  if (!toolT) return {};

  // Tool metaTitles already include the brand; use `absolute` so the layout's
  // "%s | VidTweak" template doesn't append it a second time.
  const title = toolT.metaTitle.includes('VidTweak') ? toolT.metaTitle : `${toolT.metaTitle} | VidTweak`;

  return {
    title: { absolute: title },
    description: toolT.metaDescription,
    keywords: toolT.metaKeywords,
    openGraph: {
      title,
      description: toolT.metaDescription,
      url: `https://vidtweak.com/${locale}/${tool.slugs[locale]}`,
      siteName: 'VidTweak',
      type: 'website',
      locale: ogLocales[locale],
      images: [{ url: '/og-image.jpg' }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: toolT.metaDescription,
      images: ['/og-image.jpg'],
    },
    alternates: buildAlternates(locale, (loc) => tool.slugs[loc]),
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

export default function SlugPage({ params }: PageProps) {
  const locale = params.locale as Locale;
  if (!locales.includes(locale)) notFound();

  const dict = getDictionary(locale);

  // Check if this is a static page
  const page = findPageBySlug(locale, params.slug);
  if (page) {
    const pageT = dict.pages[page.id];
    if (!pageT) notFound();

    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="prose prose-gray dark:prose-invert max-w-none prose-headings:font-display prose-h2:text-2xl prose-h2:mt-0 prose-h3:text-lg prose-a:text-brand-600 dark:prose-a:text-brand-400 prose-p:text-gray-600 dark:prose-p:text-gray-400 prose-strong:text-gray-900 dark:prose-strong:text-gray-100 prose-li:text-gray-600 dark:prose-li:text-gray-400">
          <div dangerouslySetInnerHTML={{ __html: pageT.content }} />
        </div>
      </div>
    );
  }

  // Otherwise it's a tool page
  const tool = findToolBySlug(locale, params.slug);
  if (!tool) notFound();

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

  const faqJsonLd = t.editorial?.faqs.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        inLanguage: locale,
        mainEntity: t.editorial.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      }
    : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Server-rendered SEO content — visible to crawlers */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}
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

      {/* Editorial SEO content */}
      {t.editorial && (
        <div className="max-w-3xl mx-auto mt-16 space-y-12">
          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{t.editorial.howItWorks}</h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{t.editorial.howItWorksContent}</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{t.editorial.whyItMatters}</h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{t.editorial.whyItMattersContent}</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{t.editorial.privacyTitle}</h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{t.editorial.privacyContent}</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{t.editorial.useCases}</h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{t.editorial.useCasesContent}</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{t.editorial.tips}</h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{t.editorial.tipsContent}</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">{t.editorial.faqTitle}</h2>
            <div className="space-y-6">
              {t.editorial.faqs.map((faq, i) => (
                <div key={i} className="border border-gray-200 dark:border-gray-800 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{faq.q}</h3>
                  <p className="text-gray-600 dark:text-gray-400">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

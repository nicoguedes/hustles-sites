import { Fragment } from 'react';
import Link from 'next/link';
import AdSlot from '../components/AdSlot';

const tools = [
  {
    title: 'Compresser PDF',
    description: 'Réduire la taille des fichiers PDF tout en maintenant la qualité. Idéal pour les pièces jointes et les téléchargements.',
    href: '/fr/outils/compresser-pdf',
    color: 'from-brand-500 to-red-500',
    bgLight: 'bg-brand-50',
    bgDark: 'dark:bg-brand-950/20',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 9V4.5M9 9H4.5M9 9L3.75 3.75M9 15v4.5M9 15H4.5M9 15l-5.25 5.25M15 9h4.5M15 9V4.5M15 9l5.25-5.25M15 15h4.5M15 15v4.5m0-4.5l5.25 5.25" />
      </svg>
    ),
  },
  {
    title: 'Fusionner PDF',
    description: 'Combiner plusieurs fichiers PDF en un seul document. Glisser pour réorganiser les pages.',
    href: '/fr/outils/fusionner-pdf',
    color: 'from-purple-500 to-pink-500',
    bgLight: 'bg-purple-50',
    bgDark: 'dark:bg-purple-950/20',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
      </svg>
    ),
  },
  {
    title: 'Compresser Image',
    description: 'Réduire la taille des images JPEG, PNG et WebP sans perte visible de qualité.',
    href: '/fr/outils/compresser-image',
    color: 'from-green-500 to-teal-500',
    bgLight: 'bg-green-50',
    bgDark: 'dark:bg-green-950/20',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z" />
      </svg>
    ),
  },
  {
    title: 'Redimensionner Image',
    description: 'Redimensionner les images aux dimensions exactes. Préréglages pour les réseaux sociaux inclus.',
    href: '/fr/outils/redimensionner-image',
    color: 'from-blue-500 to-cyan-500',
    bgLight: 'bg-blue-50',
    bgDark: 'dark:bg-blue-950/20',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15" />
      </svg>
    ),
  },
  {
    title: 'Convertir Image',
    description: 'Convertir instantanément entre les formats JPEG, PNG, WebP et BMP.',
    href: '/fr/outils/convertir-image',
    color: 'from-amber-500 to-orange-500',
    bgLight: 'bg-amber-50',
    bgDark: 'dark:bg-amber-950/20',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
      </svg>
    ),
  },
];

export default function FrHomePage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'SlimPDF',
    url: 'https://slimpdf.org/fr',
    description: 'Outils en ligne gratuits pour PDF et images. Tout le traitement se fait dans votre navigateur.',
    applicationCategory: 'UtilityApplication',
    operatingSystem: 'Any',
    inLanguage: 'fr',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-500/10 via-red-500/5 to-transparent dark:from-brand-500/5 dark:via-red-500/3" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight">
              <span className="bg-gradient-to-r from-brand-500 to-red-500 bg-clip-text text-transparent">
                Outils PDF et Image Gratuits
              </span>
              <br />
              <span className="text-gray-900 dark:text-white">Aucun téléchargement, 100% Privé</span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Compresser, fusionner, redimensionner et convertir vos fichiers directement dans votre navigateur.
              Vos fichiers ne quittent jamais votre appareil — entièrement gratuit et privé.
            </p>

            {/* Privacy Badge */}
            <div className="mt-8 inline-flex items-center gap-3 px-6 py-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-full">
              <svg className="w-5 h-5 text-green-600 dark:text-green-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 1a4.5 4.5 0 00-4.5 4.5V9H5a2 2 0 00-2 2v6a2 2 0 002 2h10a2 2 0 002-2v-6a2 2 0 00-2-2h-.5V5.5A4.5 4.5 0 0010 1zm3 8V5.5a3 3 0 10-6 0V9h6z" clipRule="evenodd" />
              </svg>
              <span className="text-sm font-medium text-green-700 dark:text-green-300">
                Tout le traitement se fait dans votre navigateur — les fichiers ne quittent jamais votre appareil
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Ad Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <AdSlot format="banner" />
      </div>

      {/* Tools Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool, i) => (
            <Fragment key={tool.href}>
              <Link
                href={tool.href}
                className="card group hover:shadow-lg hover:-translate-y-1 transition-all duration-200"
              >
                <div className={`w-14 h-14 rounded-2xl ${tool.bgLight} ${tool.bgDark} flex items-center justify-center mb-4`}>
                  <div className="text-brand-500">
                    {tool.icon}
                  </div>
                </div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                  {tool.title}
                </h2>
                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                  {tool.description}
                </p>
                <div className="mt-4 flex items-center text-sm font-medium text-brand-600 dark:text-brand-400">
                  Utiliser l&apos;outil
                  <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </div>
              </Link>
              {i === 2 && (
                <div key="ad-mid" className="sm:col-span-2 lg:col-span-3">
                  <AdSlot format="banner" />
                </div>
              )}
            </Fragment>
          ))}
        </div>
      </section>
    </>
  );
}

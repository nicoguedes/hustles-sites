import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    default: 'SlimPDF — Outils PDF et Image Gratuits',
    template: '%s | SlimPDF',
  },
  description:
    'Outils en ligne gratuits pour PDF et images. Compresser, fusionner, redimensionner et convertir des fichiers directement dans votre navigateur. 100% privé.',
  keywords: [
    'outils pdf',
    'compresser pdf',
    'fusionner pdf',
    'compresser image',
    'redimensionner image',
    'convertir image',
    'outils pdf gratuits',
    'éditeur pdf en ligne',
  ],
  openGraph: {
    title: 'SlimPDF — Outils PDF et Image Gratuits',
    description:
      'Outils en ligne gratuits pour PDF et images. Compresser, fusionner, redimensionner et convertir directement dans votre navigateur.',
    url: 'https://slimpdf.org/fr',
    siteName: 'SlimPDF',
    type: 'website',
    locale: 'fr_FR',
    images: [{ url: '/og-image.png' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SlimPDF — Outils PDF et Image Gratuits',
    description:
      'Outils en ligne gratuits pour PDF et images. 100% privé — vos fichiers ne quittent jamais votre navigateur.',
    images: ['/og-image.png'],
  },
  alternates: {
    canonical: 'https://slimpdf.org/fr',
    languages: {
      en: 'https://slimpdf.org',
      de: 'https://slimpdf.org/de',
      fr: 'https://slimpdf.org/fr',
    },
  },
};

export default function FrLayout({ children }: { children: React.ReactNode }) {
  return children;
}

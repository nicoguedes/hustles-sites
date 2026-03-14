import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    default: 'SlimPDF — Kostenlose PDF- & Bild-Werkzeuge',
    template: '%s | SlimPDF',
  },
  description:
    'Kostenlose Online-Werkzeuge für PDF und Bilder. Komprimieren, zusammenfügen, skalieren und konvertieren direkt im Browser. 100% privat.',
  keywords: [
    'pdf werkzeuge',
    'pdf komprimieren',
    'pdf zusammenfügen',
    'bild komprimieren',
    'bild skalieren',
    'bild konvertieren',
    'kostenlose pdf werkzeuge',
    'online pdf editor',
  ],
  openGraph: {
    title: 'SlimPDF — Kostenlose PDF- & Bild-Werkzeuge',
    description:
      'Kostenlose Online-Werkzeuge für PDF und Bilder. Komprimieren, zusammenfügen, skalieren und konvertieren direkt im Browser.',
    url: 'https://slimpdf.org/de',
    siteName: 'SlimPDF',
    type: 'website',
    locale: 'de_DE',
    images: [{ url: '/og-image.png' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SlimPDF — Kostenlose PDF- & Bild-Werkzeuge',
    description:
      'Kostenlose Online-Werkzeuge für PDF und Bilder. 100% privat — Dateien verlassen nie Ihren Browser.',
    images: ['/og-image.png'],
  },
  alternates: {
    canonical: 'https://slimpdf.org/de',
    languages: {
      en: 'https://slimpdf.org',
      de: 'https://slimpdf.org/de',
      fr: 'https://slimpdf.org/fr',
    },
  },
};

export default function DeLayout({ children }: { children: React.ReactNode }) {
  return children;
}

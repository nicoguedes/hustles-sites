import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Bild komprimieren — Bildgröße kostenlos reduzieren',
  description:
    'JPEG-, PNG- und WebP-Bilder kostenlos online komprimieren. Bildgröße reduzieren ohne Qualitätsverlust. Stapelverarbeitung unterstützt.',
  keywords: ['bild komprimieren', 'bildgröße reduzieren', 'bild verkleinern', 'jpeg komprimieren', 'png komprimieren', 'bild optimieren'],
  openGraph: {
    title: 'Bild komprimieren — Bildgröße kostenlos reduzieren',
    description: 'Bildgröße reduzieren ohne Qualitätsverlust. Kostenlos, privat, Stapelverarbeitung.',
    url: 'https://slimpdf.org/de/werkzeuge/bild-komprimieren',
  },
  alternates: {
    canonical: 'https://slimpdf.org/de/werkzeuge/bild-komprimieren',
    languages: {
      en: 'https://slimpdf.org/tools/compress-image',
      de: 'https://slimpdf.org/de/werkzeuge/bild-komprimieren',
      fr: 'https://slimpdf.org/fr/outils/compresser-image',
    },
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

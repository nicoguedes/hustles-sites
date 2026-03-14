import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Bild konvertieren — Bildformat kostenlos umwandeln',
  description:
    'Bilder kostenlos zwischen JPEG, PNG, WebP und BMP konvertieren. Stapelkonvertierung unterstützt. Kein Upload nötig — 100% privat.',
  keywords: ['bild konvertieren', 'png zu jpg', 'webp zu png', 'bild format ändern', 'jpg zu png', 'bildformat konverter'],
  openGraph: {
    title: 'Bild konvertieren — Bildformat kostenlos umwandeln',
    description: 'Bilder zwischen JPEG, PNG, WebP und BMP konvertieren. Kostenlos, privat, Stapelverarbeitung.',
    url: 'https://slimpdf.org/de/werkzeuge/bild-konvertieren',
  },
  alternates: {
    canonical: 'https://slimpdf.org/de/werkzeuge/bild-konvertieren',
    languages: {
      en: 'https://slimpdf.org/tools/convert-image',
      de: 'https://slimpdf.org/de/werkzeuge/bild-konvertieren',
      fr: 'https://slimpdf.org/fr/outils/convertir-image',
    },
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

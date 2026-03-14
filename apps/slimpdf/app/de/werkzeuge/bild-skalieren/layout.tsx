import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Bild skalieren — Bildgröße kostenlos ändern',
  description:
    'Bilder kostenlos online auf exakte Maße skalieren. Inklusive Vorlagen für Instagram, Twitter, Facebook und LinkedIn. Kein Upload nötig.',
  keywords: ['bild skalieren', 'bildgröße ändern', 'bild vergrößern', 'bild verkleinern', 'social media bildgröße'],
  openGraph: {
    title: 'Bild skalieren — Bildgröße kostenlos ändern',
    description: 'Bilder skalieren mit Social-Media-Vorlagen. Kostenlos, privat, kein Upload nötig.',
    url: 'https://slimpdf.org/de/werkzeuge/bild-skalieren',
  },
  alternates: {
    canonical: 'https://slimpdf.org/de/werkzeuge/bild-skalieren',
    languages: {
      en: 'https://slimpdf.org/tools/resize-image',
      de: 'https://slimpdf.org/de/werkzeuge/bild-skalieren',
      fr: 'https://slimpdf.org/fr/outils/redimensionner-image',
    },
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

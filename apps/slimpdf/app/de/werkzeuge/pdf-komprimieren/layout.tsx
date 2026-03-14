import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'PDF komprimieren — PDF-Dateigröße kostenlos verkleinern',
  description:
    'PDF-Dateien kostenlos online komprimieren. PDF verkleinern ohne Qualitätsverlust. Kein Upload nötig — 100% privat, funktioniert direkt im Browser.',
  keywords: ['pdf komprimieren', 'pdf verkleinern', 'pdf kompressor', 'pdf dateigröße reduzieren', 'pdf kleiner machen'],
  openGraph: {
    title: 'PDF komprimieren — PDF-Dateigröße kostenlos verkleinern',
    description: 'PDF verkleinern ohne Qualitätsverlust. Kostenlos, privat, kein Upload nötig.',
    url: 'https://slimpdf.org/de/werkzeuge/pdf-komprimieren',
  },
  alternates: {
    canonical: 'https://slimpdf.org/de/werkzeuge/pdf-komprimieren',
    languages: {
      en: 'https://slimpdf.org/tools/compress-pdf',
      de: 'https://slimpdf.org/de/werkzeuge/pdf-komprimieren',
      fr: 'https://slimpdf.org/fr/outils/compresser-pdf',
    },
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

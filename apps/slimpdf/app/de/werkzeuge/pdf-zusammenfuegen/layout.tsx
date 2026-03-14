import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'PDF zusammenfügen — Mehrere PDFs kostenlos vereinen',
  description:
    'PDF-Dateien kostenlos online zusammenfügen und kombinieren. Seiten einfach neu ordnen. Kein Upload nötig — funktioniert direkt im Browser.',
  keywords: ['pdf zusammenfügen', 'pdf vereinen', 'pdf kombinieren', 'pdf zusammenführen online', 'pdf dateien verbinden'],
  openGraph: {
    title: 'PDF zusammenfügen — Mehrere PDFs kostenlos vereinen',
    description: 'Mehrere PDF-Dateien zu einem Dokument kombinieren. Kostenlos, privat, kein Upload nötig.',
    url: 'https://slimpdf.org/de/werkzeuge/pdf-zusammenfuegen',
  },
  alternates: {
    canonical: 'https://slimpdf.org/de/werkzeuge/pdf-zusammenfuegen',
    languages: {
      en: 'https://slimpdf.org/tools/merge-pdf',
      de: 'https://slimpdf.org/de/werkzeuge/pdf-zusammenfuegen',
      fr: 'https://slimpdf.org/fr/outils/fusionner-pdf',
    },
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

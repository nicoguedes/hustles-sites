import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Fusionner PDF en ligne — Combiner des PDFs gratuitement',
  description:
    'Fusionner et combiner plusieurs fichiers PDF en un seul document gratuitement. Réorganiser les pages facilement. Aucun téléversement nécessaire — fonctionne dans votre navigateur.',
  keywords: ['fusionner pdf', 'combiner pdf', 'joindre pdf', 'fusionner pdf en ligne gratuit', 'combineur pdf'],
  openGraph: {
    title: 'Fusionner PDF en ligne — Combiner des PDFs gratuitement',
    description: 'Combiner plusieurs fichiers PDF en un seul document gratuitement. Aucun téléversement nécessaire.',
    url: 'https://slimpdf.org/fr/outils/fusionner-pdf',
  },
  alternates: {
    canonical: 'https://slimpdf.org/fr/outils/fusionner-pdf',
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

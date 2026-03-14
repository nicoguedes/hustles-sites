import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Compresser PDF en ligne — Réduire la taille PDF gratuitement',
  description:
    'Compresser des fichiers PDF en ligne gratuitement. Réduire la taille des PDF sans perte de qualité. Aucun téléversement nécessaire — 100% privé, fonctionne dans votre navigateur.',
  keywords: ['compresser pdf', 'réduire taille pdf', 'compresseur pdf', 'pdf plus petit', 'réducteur pdf'],
  openGraph: {
    title: 'Compresser PDF en ligne — Réduire la taille PDF gratuitement',
    description: 'Réduire la taille des PDF sans perte de qualité. Gratuit, privé, aucun téléversement nécessaire.',
    url: 'https://slimpdf.org/fr/outils/compresser-pdf',
  },
  alternates: {
    canonical: 'https://slimpdf.org/fr/outils/compresser-pdf',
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

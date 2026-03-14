import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Redimensionner Image en ligne — Redimensionneur d\'image gratuit',
  description:
    'Redimensionner des images aux dimensions exactes en ligne gratuitement. Préréglages pour Instagram, Twitter, Facebook et LinkedIn inclus. Aucun téléversement nécessaire.',
  keywords: ['redimensionner image', 'changer taille image', 'redimensionneur image', 'dimensions image', 'taille image réseaux sociaux'],
  openGraph: {
    title: 'Redimensionner Image en ligne — Redimensionneur d\'image gratuit',
    description: 'Redimensionner des images avec préréglages pour les réseaux sociaux. Gratuit, privé, aucun téléversement nécessaire.',
    url: 'https://slimpdf.org/fr/outils/redimensionner-image',
  },
  alternates: {
    canonical: 'https://slimpdf.org/fr/outils/redimensionner-image',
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

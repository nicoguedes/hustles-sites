import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Compresser Image en ligne — Compresseur d\'image gratuit',
  description:
    'Compresser des images JPEG, PNG et WebP en ligne gratuitement. Réduire la taille des images sans perte de qualité. Compression par lots supportée.',
  keywords: ['compresser image', 'réduire taille image', 'compresseur image', 'compresser jpeg', 'compresser png', 'optimiser image'],
  openGraph: {
    title: 'Compresser Image en ligne — Compresseur d\'image gratuit',
    description: 'Réduire la taille des images sans perte de qualité. Gratuit, privé, compression par lots.',
    url: 'https://slimpdf.org/fr/outils/compresser-image',
  },
  alternates: {
    canonical: 'https://slimpdf.org/fr/outils/compresser-image',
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

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Convertir Image en ligne — Convertisseur d\'image gratuit',
  description:
    'Convertir des images entre JPEG, PNG, WebP et BMP gratuitement. Conversion par lots supportée. Aucun téléversement nécessaire — 100% privé.',
  keywords: ['convertir image', 'png en jpg', 'webp en png', 'convertisseur image', 'jpg en png', 'convertir format image'],
  openGraph: {
    title: 'Convertir Image en ligne — Convertisseur d\'image gratuit',
    description: 'Convertir entre JPEG, PNG, WebP et BMP. Gratuit, privé, conversion par lots.',
    url: 'https://slimpdf.org/fr/outils/convertir-image',
  },
  alternates: {
    canonical: 'https://slimpdf.org/fr/outils/convertir-image',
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

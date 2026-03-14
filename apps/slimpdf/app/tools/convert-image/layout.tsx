import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Convert Image Format Online — Free Image Converter',
  description:
    'Convert images between JPEG, PNG, WebP, and BMP formats for free. Batch conversion supported. No upload needed — 100% private.',
  keywords: ['convert image', 'png to jpg', 'webp to png', 'image converter', 'jpg to png', 'image format converter'],
  openGraph: {
    title: 'Convert Image Format Online — Free Image Converter',
    description: 'Convert between JPEG, PNG, WebP, and BMP formats. Free, private, batch support.',
    url: 'https://slimpdf.org/tools/convert-image',
  },
  alternates: {
    languages: {
      'en': 'https://slimpdf.org/tools/convert-image',
      'es': 'https://slimpdf.org/es/herramientas/convertir-imagen',
      'de': 'https://slimpdf.org/de/werkzeuge/bild-konvertieren',
      'fr': 'https://slimpdf.org/fr/outils/convertir-image',
    },
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

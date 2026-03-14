import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Comprimir Imágenes Online — Compresor de Imágenes Gratis',
  description:
    'Comprimir imágenes JPEG, PNG y WebP online gratis. Reduce el tamaño de imágenes sin perder calidad. Compresión por lotes disponible.',
  keywords: ['comprimir imagen', 'reducir tamaño imagen', 'compresor de imágenes', 'comprimir jpeg', 'comprimir png', 'optimizar imagen'],
  openGraph: {
    title: 'Comprimir Imágenes Online — Compresor de Imágenes Gratis',
    description: 'Reduce el tamaño de imágenes sin perder calidad. Gratis, privado, compresión por lotes.',
    url: 'https://slimpdf.org/es/herramientas/comprimir-imagen',
  },
  alternates: {
    canonical: 'https://slimpdf.org/es/herramientas/comprimir-imagen',
    languages: {
      en: 'https://slimpdf.org/tools/compress-image',
      es: 'https://slimpdf.org/es/herramientas/comprimir-imagen',
      de: 'https://slimpdf.org/de/werkzeuge/bild-komprimieren',
      fr: 'https://slimpdf.org/fr/outils/compresser-image',
    },
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

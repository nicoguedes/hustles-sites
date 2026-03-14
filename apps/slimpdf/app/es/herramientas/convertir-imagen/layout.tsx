import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Convertir Formato de Imagen Online — Conversor de Imágenes Gratis',
  description:
    'Convertir imágenes entre formatos JPEG, PNG, WebP y BMP gratis. Conversión por lotes disponible. Sin subir archivos — 100% privado.',
  keywords: ['convertir imagen', 'png a jpg', 'webp a png', 'conversor de imágenes', 'jpg a png', 'convertir formato imagen'],
  openGraph: {
    title: 'Convertir Formato de Imagen Online — Conversor de Imágenes Gratis',
    description: 'Convierte entre formatos JPEG, PNG, WebP y BMP. Gratis, privado, conversión por lotes.',
    url: 'https://slimpdf.org/es/herramientas/convertir-imagen',
  },
  alternates: {
    canonical: 'https://slimpdf.org/es/herramientas/convertir-imagen',
    languages: {
      en: 'https://slimpdf.org/tools/convert-image',
      es: 'https://slimpdf.org/es/herramientas/convertir-imagen',
      de: 'https://slimpdf.org/de/werkzeuge/bild-konvertieren',
      fr: 'https://slimpdf.org/fr/outils/convertir-image',
    },
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Redimensionar Imagen Online — Cambiar Tamaño de Imagen Gratis',
  description:
    'Redimensionar imágenes a dimensiones exactas online gratis. Incluye plantillas para Instagram, Twitter, Facebook y LinkedIn. Sin subir archivos.',
  keywords: ['redimensionar imagen', 'cambiar tamaño imagen', 'redimensionar foto', 'tamaño imagen redes sociales', 'resize imagen online'],
  openGraph: {
    title: 'Redimensionar Imagen Online — Cambiar Tamaño de Imagen Gratis',
    description: 'Redimensionar imágenes con plantillas para redes sociales. Gratis, privado, sin subir archivos.',
    url: 'https://slimpdf.org/es/herramientas/redimensionar-imagen',
  },
  alternates: {
    canonical: 'https://slimpdf.org/es/herramientas/redimensionar-imagen',
    languages: {
      en: 'https://slimpdf.org/tools/resize-image',
      es: 'https://slimpdf.org/es/herramientas/redimensionar-imagen',
      de: 'https://slimpdf.org/de/werkzeuge/bild-skalieren',
      fr: 'https://slimpdf.org/fr/outils/redimensionner-image',
    },
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

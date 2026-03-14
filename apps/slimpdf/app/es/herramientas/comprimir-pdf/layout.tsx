import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Comprimir PDF Online — Reducir Tamaño PDF Gratis',
  description:
    'Comprimir archivos PDF online gratis. Reduce el tamaño de tus PDF sin perder calidad. Sin subir archivos — 100% privado, funciona en tu navegador.',
  keywords: ['comprimir pdf', 'reducir tamaño pdf', 'compresor pdf', 'comprimir pdf online gratis', 'reducir peso pdf'],
  openGraph: {
    title: 'Comprimir PDF Online — Reducir Tamaño PDF Gratis',
    description: 'Reduce el tamaño de archivos PDF sin perder calidad. Gratis, privado, sin necesidad de subir archivos.',
    url: 'https://slimpdf.org/es/herramientas/comprimir-pdf',
  },
  alternates: {
    canonical: 'https://slimpdf.org/es/herramientas/comprimir-pdf',
    languages: {
      en: 'https://slimpdf.org/tools/compress-pdf',
      es: 'https://slimpdf.org/es/herramientas/comprimir-pdf',
      de: 'https://slimpdf.org/de/werkzeuge/pdf-komprimieren',
      fr: 'https://slimpdf.org/fr/outils/compresser-pdf',
    },
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

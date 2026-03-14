import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Unir PDF Online — Combinar Archivos PDF Gratis',
  description:
    'Unir y combinar múltiples archivos PDF en un solo documento gratis. Reordena las páginas fácilmente. Sin subir archivos — funciona completamente en tu navegador.',
  keywords: ['unir pdf', 'combinar archivos pdf', 'juntar pdf', 'unir pdf online gratis', 'fusionar pdf'],
  openGraph: {
    title: 'Unir PDF Online — Combinar Archivos PDF Gratis',
    description: 'Combina múltiples archivos PDF en un solo documento gratis. Sin subir archivos.',
    url: 'https://slimpdf.org/es/herramientas/unir-pdf',
  },
  alternates: {
    canonical: 'https://slimpdf.org/es/herramientas/unir-pdf',
    languages: {
      en: 'https://slimpdf.org/tools/merge-pdf',
      es: 'https://slimpdf.org/es/herramientas/unir-pdf',
      de: 'https://slimpdf.org/de/werkzeuge/pdf-zusammenfuegen',
      fr: 'https://slimpdf.org/fr/outils/fusionner-pdf',
    },
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

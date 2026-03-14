import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Unir PDF — Junte Múltiplos PDFs Grátis',
  description:
    'Una múltiplos arquivos PDF em um único documento online grátis. Reordene as páginas como quiser. 100% privado.',
  keywords: ['unir pdf', 'juntar pdf', 'combinar arquivos pdf', 'mesclar pdf', 'unir pdf online'],
  alternates: {
    canonical: 'https://slimpdf.org/pt-br/ferramentas/unir-pdf',
    languages: {
      en: 'https://slimpdf.org/tools/merge-pdf',
      'pt-BR': 'https://slimpdf.org/pt-br/ferramentas/unir-pdf',
      es: 'https://slimpdf.org/es/herramientas/unir-pdf',
      de: 'https://slimpdf.org/de/werkzeuge/pdf-zusammenfuegen',
      fr: 'https://slimpdf.org/fr/outils/fusionner-pdf',
    },
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

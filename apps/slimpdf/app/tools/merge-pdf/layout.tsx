import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Merge PDF Files Online — Combine PDFs Free',
  description:
    'Merge and combine multiple PDF files into one document for free. Reorder pages easily. No upload needed — works entirely in your browser.',
  keywords: ['merge pdf', 'combine pdf files', 'join pdf', 'merge pdf online free', 'pdf combiner'],
  openGraph: {
    title: 'Merge PDF Files Online — Combine PDFs Free',
    description: 'Combine multiple PDF files into one document for free. No upload needed.',
    url: 'https://slimpdf.org/tools/merge-pdf',
  },
  alternates: {
    languages: {
      'en': 'https://slimpdf.org/tools/merge-pdf',
      'es': 'https://slimpdf.org/es/herramientas/unir-pdf',
      'de': 'https://slimpdf.org/de/werkzeuge/pdf-zusammenfuegen',
      'fr': 'https://slimpdf.org/fr/outils/fusionner-pdf',
    },
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

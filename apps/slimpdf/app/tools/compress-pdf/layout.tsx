import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Compress PDF Online — Reduce PDF File Size Free',
  description:
    'Compress PDF files online for free. Reduce PDF file size without losing quality. No upload needed — 100% private, works in your browser.',
  keywords: ['compress pdf', 'reduce pdf size', 'pdf compressor', 'shrink pdf', 'pdf file size reducer'],
  openGraph: {
    title: 'Compress PDF Online — Reduce PDF File Size Free',
    description: 'Reduce PDF file size without losing quality. Free, private, no upload needed.',
    url: 'https://slimpdf.org/tools/compress-pdf',
  },
  alternates: {
    languages: {
      'en': 'https://slimpdf.org/tools/compress-pdf',
      'es': 'https://slimpdf.org/es/herramientas/comprimir-pdf',
      'de': 'https://slimpdf.org/de/werkzeuge/pdf-komprimieren',
      'fr': 'https://slimpdf.org/fr/outils/compresser-pdf',
    },
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

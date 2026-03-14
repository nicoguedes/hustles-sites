import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Comprimir PDF — Reduza o Tamanho dos Seus PDFs Grátis',
  description:
    'Comprima arquivos PDF online grátis. Reduza o tamanho do PDF mantendo a qualidade. 100% privado — seus arquivos nunca saem do navegador.',
  keywords: ['comprimir pdf', 'reduzir tamanho pdf', 'compactar pdf', 'comprimir pdf online', 'diminuir pdf'],
  alternates: {
    canonical: 'https://slimpdf.org/pt-br/ferramentas/comprimir-pdf',
    languages: {
      en: 'https://slimpdf.org/tools/compress-pdf',
      'pt-BR': 'https://slimpdf.org/pt-br/ferramentas/comprimir-pdf',
      es: 'https://slimpdf.org/es/herramientas/comprimir-pdf',
      de: 'https://slimpdf.org/de/werkzeuge/pdf-komprimieren',
      fr: 'https://slimpdf.org/fr/outils/compresser-pdf',
    },
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

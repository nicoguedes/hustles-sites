import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Número por Extenso em Português Online',
  description:
    'Converta números para extenso em português. Suporte a inteiros, decimais e negativos. Ideal para cheques, contratos e documentos.',
  keywords: [
    'número por extenso',
    'número por extenso online',
    'escrever número por extenso',
    'converter número para extenso',
    'valor por extenso',
    'número por extenso em português',
    'extenso de número',
  ],
  openGraph: {
    title: 'Número por Extenso em Português Online',
    description: 'Converta números para extenso em português. Suporte a inteiros e decimais.',
    url: 'https://geradorfacil.com/ferramentas/numero-extenso',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

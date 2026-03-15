import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Remover Acentos de Texto Online',
  description:
    'Remova acentos e caracteres especiais de textos em português online. Transforme á, é, í, ó, ú, ã, õ, ç em caracteres sem acento.',
  keywords: [
    'remover acentos',
    'tirar acentos online',
    'remover acentuação',
    'texto sem acento',
    'remover cedilha',
    'normalizar texto',
    'remover caracteres especiais',
  ],
  openGraph: {
    title: 'Remover Acentos de Texto Online',
    description: 'Remova acentos e caracteres especiais de textos em português.',
    url: 'https://geradorfacil.com/ferramentas/remover-acentos',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

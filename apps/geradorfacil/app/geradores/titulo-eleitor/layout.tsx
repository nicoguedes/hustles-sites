import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Gerador de Título de Eleitor Válido Online Grátis',
  description:
    'Gere números de Título de Eleitor válidos para testes e desenvolvimento. Gerador de título eleitoral online, gratuito e rápido.',
  keywords: [
    'gerador de título de eleitor',
    'gerar título de eleitor válido',
    'título de eleitor para teste',
    'título eleitoral falso',
    'gerar título de eleitor online',
    'gerador de título eleitoral grátis',
    'título de eleitor válido para teste',
  ],
  openGraph: {
    title: 'Gerador de Título de Eleitor Válido Online Grátis',
    description: 'Gere números de Título de Eleitor válidos para testes e desenvolvimento.',
    url: 'https://geradorfacil.com/geradores/titulo-eleitor',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

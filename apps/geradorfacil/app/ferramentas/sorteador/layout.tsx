import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sorteador de Números Online Grátis - Rifas e Sorteios | GeradorFacil',
  description:
    'Sorteie números aleatórios sem repetição com animação visual. Ideal para rifas, bingos e loterias, sem cadastro, processamento 100% local.',
  keywords: [
    'sorteador de números',
    'sorteio online',
    'sortear número',
    'sorteador online',
    'sorteio de números aleatórios',
    'rifa online',
    'bingo online',
    'sorteio sem repetição',
  ],
  alternates: {
    canonical: 'https://geradorfacil.com/ferramentas/sorteador',
  },
  openGraph: {
    title: 'Sorteador de Números Online Grátis - Rifas e Sorteios',
    description: 'Sorteie números aleatórios para rifas e sorteios. Gratuito, sem cadastro, 100% local.',
    url: 'https://geradorfacil.com/ferramentas/sorteador',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

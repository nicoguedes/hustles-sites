import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sorteador de Números Online',
  description:
    'Sorteie números aleatórios online com animação. Ideal para rifas, bingos, sorteios e loterias. Sem repetição, rápido e gratuito.',
  keywords: [
    'sorteador de números',
    'sorteio online',
    'sortear número',
    'sorteador online',
    'sorteio de números aleatórios',
    'rifa online',
    'bingo online',
  ],
  openGraph: {
    title: 'Sorteador de Números Online',
    description: 'Sorteie números aleatórios com animação. Ideal para rifas e sorteios.',
    url: 'https://geradorfacil.com/ferramentas/sorteador',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

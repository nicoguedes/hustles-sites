import type { Metadata } from 'next';
import { pageMetadata } from '@/app/lib/seo';

export const metadata: Metadata = pageMetadata({
  path: '/sobre',
  title: 'Sobre o CalculePro — Quem Somos',
  description:
    'Conheça o CalculePro: calculadoras online gratuitas para trabalhadores brasileiros. Cálculos trabalhistas, financeiros e do dia a dia, 100% grátis e sem cadastro.',
  ogDescription: 'Calculadoras online gratuitas para trabalhadores brasileiros. Conheça nossa missão.',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

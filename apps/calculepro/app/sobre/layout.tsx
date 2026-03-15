import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sobre o CalculePro — Quem Somos',
  description:
    'Conheça o CalculePro: calculadoras online gratuitas para trabalhadores brasileiros. Cálculos trabalhistas, financeiros e do dia a dia, 100% grátis e sem cadastro.',
  openGraph: {
    type: 'website',
    title: 'Sobre o CalculePro — Quem Somos',
    description:
      'Calculadoras online gratuitas para trabalhadores brasileiros. Conheça nossa missão.',
    url: 'https://calculepro.com.br/sobre',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

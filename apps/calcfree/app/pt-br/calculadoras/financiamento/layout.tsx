import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Simulador de Financiamento 2025 — Tabela SAC e Price',
  description:
    'Simule seu financiamento imobiliário com tabelas SAC e Price. Compare parcelas, juros totais e escolha a melhor opção. Gratuito.',
  keywords: [
    'simulador financiamento',
    'tabela sac',
    'tabela price',
    'financiamento imobiliário',
    'simulador prestação',
  ],
  openGraph: {
    title: 'Simulador de Financiamento 2025 — CalcFree',
    description:
      'Simule seu financiamento imobiliário com tabelas SAC e Price. Compare parcelas, juros totais e escolha a melhor opção. Gratuito.',
    url: 'https://calcfree.org/pt-br/calculadoras/financiamento',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

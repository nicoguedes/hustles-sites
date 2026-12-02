import type { Metadata } from 'next';
import { pageMetadata } from '@/app/lib/seo';

export const metadata: Metadata = pageMetadata({
  path: '/calculadoras/salario-liquido',
  title: 'Calculadora de Salário Líquido 2026 — INSS e IRRF',
  description:
    'Calcule seu salário líquido 2026 com INSS progressivo (teto R$ 8.475,55) e IRRF com a nova isenção até R$ 5.000 da Lei 15.270/2025. Grátis e instantâneo.',
  keywords: [
    'calculadora salário líquido',
    'calcular salário líquido',
    'desconto inss',
    'desconto irrf',
    'salário líquido 2026',
    'tabela inss 2026',
    'tabela irrf 2026',
    'calculadora salário',
    'salário bruto para líquido',
  ],
  ogDescription: 'Salário líquido com as tabelas de 2026: INSS progressivo e IRRF com isenção até R$ 5.000.',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Calculadora de Salário Líquido 2025 — INSS e IRRF',
  description:
    'Calcule seu salário líquido com descontos de INSS e IRRF. Tabelas atualizadas para 2025 com a nova faixa de isenção. Resultado instantâneo e gratuito.',
  keywords: [
    'calculadora salário líquido',
    'calcular salário líquido',
    'desconto inss',
    'desconto irrf',
    'salário líquido 2025',
    'tabela inss 2025',
    'tabela irrf 2025',
    'calculadora salário',
    'salário bruto para líquido',
  ],
  openGraph: {
    type: 'website',
    title: 'Calculadora de Salário Líquido 2025 — INSS e IRRF',
    description:
      'Calcule seu salário líquido com descontos de INSS e IRRF. Tabelas atualizadas para 2025.',
    url: 'https://calculepro.com.br/calculadoras/salario-liquido',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Calculadora de Juros Compostos 2026 — Simule Investimentos Grátis',
  description:
    'Calcule juros compostos com aportes mensais. Simule investimentos, poupança, CDB, Tesouro Direto e mais. Gráfico e tabela mês a mês. 100% grátis.',
  keywords: [
    'calculadora juros compostos',
    'juros compostos',
    'simulador de investimentos',
    'calculadora de investimento',
    'juros sobre juros',
    'rendimento composto',
    'simulador poupança',
    'calculadora CDB',
    'calculadora tesouro direto',
    'juros compostos fórmula',
  ],
  openGraph: {
    type: 'website',
    title: 'Calculadora de Juros Compostos 2026 — Simule Investimentos Grátis',
    description:
      'Simule juros compostos com aportes mensais. Veja o montante final, total investido e rendimento. Gratuito.',
    url: 'https://calculepro.com.br/calculadoras/juros-compostos',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

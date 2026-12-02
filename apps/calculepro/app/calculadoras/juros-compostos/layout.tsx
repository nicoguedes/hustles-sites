import type { Metadata } from 'next';
import { pageMetadata } from '@/app/lib/seo';

export const metadata: Metadata = pageMetadata({
  path: '/calculadoras/juros-compostos',
  title: 'Calculadora de Juros Compostos 2026 — Simule Investimentos Grátis',
  description:
    'Calcule juros compostos com aportes mensais e compare com Selic, CDI, poupança e IPCA atualizados pelo Banco Central. Gráfico e tabela mês a mês. Grátis.',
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
  ogDescription: 'Simule juros compostos com aportes mensais. Veja o montante final, total investido e rendimento. Gratuito.',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

import type { Metadata } from 'next';
import { OG_DEFAULTS, twitterCard } from '../../lib/seo';

export const metadata: Metadata = {
  title: 'Calculadora de Juros Compostos Online Grátis - Aporte Mensal | GeradorFacil',
  description:
    'Calcule juros compostos com fórmula M = C(1+i)^t e aportes mensais. Simule CDB, poupança e Tesouro Direto, sem cadastro, processamento 100% local.',
  keywords: [
    'calculadora de juros compostos',
    'juros compostos online',
    'simulador de investimentos',
    'cdb calculator',
    'fórmula juros compostos',
    'aporte mensal',
    'rendimento poupança',
  ],
  alternates: {
    canonical: 'https://geradorfacil.com/calculadoras/juros-compostos',
  },
  openGraph: {
    ...OG_DEFAULTS,
    title: 'Calculadora de Juros Compostos Online Grátis - Aporte Mensal',
    description:
      'Simule juros compostos com aportes mensais. Gratuito, sem cadastro, processamento 100% local.',
    url: 'https://geradorfacil.com/calculadoras/juros-compostos',
  },
  twitter: twitterCard(
    'Calculadora de Juros Compostos Online Grátis - Aporte Mensal',
    'Simule juros compostos com aportes mensais. Gratuito, sem cadastro, processamento 100% local.'
  ),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

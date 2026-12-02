import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Custo por Km Uber e 99 — Calculadora de Custo Real Motorista App',
  description:
    'Calculadora de custo por km para motorista de Uber, 99 e iFood. Calcule custo real por km rodado com combustível, manutenção, depreciação, seguro, IPVA e impostos. Descubra seu lucro líquido mensal.',
  keywords: [
    'custo por km uber',
    'custo por km motorista app',
    'custo por km 99',
    'quanto custa rodar uber',
    'calculadora custo km',
    'calculadora uber e 99',
    'custo real por km',
    'lucro motorista aplicativo',
    'quanto ganha motorista uber',
    'custo km rodado uber',
    'simulador custo motorista',
    'calculadora uber',
    'motorista de aplicativo impostos',
    'lucro líquido uber',
  ],
  alternates: { canonical: '/calculadoras/custo-km' },
  openGraph: {
    title: 'Custo por Km Uber e 99 — Calculadora de Custo Real',
    description: 'Calcule o custo real por km e o lucro líquido mensal como motorista de Uber, 99 e iFood. Calculadora gratuita.',
    url: 'https://custokm.com.br/calculadoras/custo-km',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

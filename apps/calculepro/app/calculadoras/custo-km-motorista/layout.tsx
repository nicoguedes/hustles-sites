import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Calculadora Motorista de App — Custo por Km e Lucro Real',
  description:
    'Calcule o custo real por km rodado como motorista de app (Uber, 99, iFood). Inclui combustível, manutenção, depreciação, impostos e lucro líquido por corrida.',
  keywords: [
    'calculadora motorista app',
    'custo por km uber',
    'custo por km 99',
    'quanto ganha motorista uber',
    'calculadora uber',
    'lucro motorista aplicativo',
    'custo por km rodado',
    'vale a pena ser uber',
    'calculadora corrida uber',
    'motorista de aplicativo impostos',
  ],
  openGraph: {
    type: 'website',
    title: 'Calculadora Motorista de App — Custo por Km e Lucro Real',
    description: 'Descubra o custo real por km e o lucro líquido como motorista de app.',
    url: 'https://calculepro.com.br/calculadoras/custo-km-motorista',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

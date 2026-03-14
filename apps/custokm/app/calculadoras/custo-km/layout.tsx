import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Custo Real por Km — Calculadora Motorista de App',
  description:
    'Calcule o custo real por km rodado como motorista de app (Uber, 99, iFood). Inclui combustível, manutenção, depreciação, seguro, IPVA, impostos e lucro líquido mensal.',
  keywords: [
    'custo por km uber',
    'custo por km 99',
    'custo por km motorista app',
    'quanto custa rodar uber',
    'calculadora custo km',
    'lucro motorista aplicativo',
    'custo real por km',
    'quanto ganha motorista uber',
    'vale a pena ser uber',
    'calculadora uber',
    'motorista de aplicativo impostos',
    'custo km rodado',
  ],
  openGraph: {
    title: 'Custo Real por Km — CustoKm',
    description: 'Calcule o custo real por km e o lucro líquido como motorista de app.',
    url: 'https://custokm.com.br/calculadoras/custo-km',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

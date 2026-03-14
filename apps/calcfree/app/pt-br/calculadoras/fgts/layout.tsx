import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Calculadora de FGTS 2025 — Simule seu Saldo',
  description:
    'Calcule o saldo acumulado do seu FGTS. Depósito mensal de 8% do salário com simulação de rendimento. Gratuito.',
  keywords: [
    'calculadora fgts',
    'saldo fgts',
    'simulador fgts',
    'fgts acumulado',
    'depósito fgts',
  ],
  openGraph: {
    title: 'Calculadora de FGTS 2025 — CalcFree',
    description:
      'Calcule o saldo acumulado do seu FGTS. Depósito mensal de 8% do salário com simulação de rendimento. Gratuito.',
    url: 'https://calcfree.org/pt-br/calculadoras/fgts',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Calculadora de Imposto de Renda 2025 — Simule seu IR',
  description:
    'Calcule o Imposto de Renda sobre seu salário. Desconto automático do INSS, alíquotas progressivas e dedução simplificada. Gratuito.',
  keywords: [
    'calculadora imposto de renda',
    'irrf',
    'ir 2025',
    'imposto de renda salário',
    'simulador ir',
  ],
  openGraph: {
    title: 'Calculadora de Imposto de Renda 2025 — CalcFree',
    description:
      'Calcule o Imposto de Renda sobre seu salário. Desconto automático do INSS, alíquotas progressivas e dedução simplificada. Gratuito.',
    url: 'https://calcfree.org/pt-br/calculadoras/imposto-de-renda',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

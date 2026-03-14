import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Calculadora de INSS 2025 — Calcule o Desconto do INSS',
  description:
    'Calcule o desconto do INSS sobre seu salário com as alíquotas progressivas atualizadas de 2025. Resultado instantâneo e gratuito.',
  keywords: [
    'calculadora inss',
    'desconto inss',
    'alíquota inss',
    'inss 2025',
    'contribuição inss',
  ],
  openGraph: {
    title: 'Calculadora de INSS 2025 — CalcFree',
    description:
      'Calcule o desconto do INSS sobre seu salário com as alíquotas progressivas atualizadas de 2025. Resultado instantâneo e gratuito.',
    url: 'https://calcfree.org/pt-br/calculadoras/inss',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

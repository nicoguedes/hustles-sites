import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Calculadora de Interés Compuesto Gratis',
  description:
    'Calcula el interés compuesto de tus inversiones con aportes mensuales. Simulador de inversiones gratis, rápido y sin registro.',
  keywords:
    'calculadora de interés compuesto, simulador de inversiones, interés compuesto, calculadora de ahorro, rendimiento de inversión',
  openGraph: {
    title: 'Calculadora de Interés Compuesto Gratis',
    description:
      'Calcula el interés compuesto de tus inversiones con aportes mensuales. Simulador gratis.',
    url: 'https://calcfree.org/es/calculadoras/interes-compuesto',
  },
  alternates: {
    canonical: 'https://calcfree.org/es/calculadoras/interes-compuesto',
    languages: {
      en: 'https://calcfree.org/calculators/compound-interest',
      'pt-BR': 'https://calcfree.org/pt-br/calculadoras/juros-compostos',
      es: 'https://calcfree.org/es/calculadoras/interes-compuesto',
    },
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

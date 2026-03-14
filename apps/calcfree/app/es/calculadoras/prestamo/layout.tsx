import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Calculadora de Préstamo Gratis',
  description:
    'Calcula la cuota mensual de tu préstamo, el total de intereses y consulta la tabla de amortización completa. Simulador de crédito gratis.',
  keywords:
    'calculadora de préstamo, simulador de crédito, calculadora de cuotas, tabla de amortización, préstamo personal',
  openGraph: {
    title: 'Calculadora de Préstamo Gratis',
    description:
      'Calcula la cuota mensual, intereses totales y tabla de amortización de tu préstamo.',
    url: 'https://calcfree.org/es/calculadoras/prestamo',
  },
  alternates: {
    canonical: 'https://calcfree.org/es/calculadoras/prestamo',
    languages: {
      en: 'https://calcfree.org/calculators/loan',
      'pt-BR': 'https://calcfree.org/pt-br/calculadoras/financiamento',
      es: 'https://calcfree.org/es/calculadoras/prestamo',
    },
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

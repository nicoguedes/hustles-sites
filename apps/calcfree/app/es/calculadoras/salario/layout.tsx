import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Calculadora de Salario Gratis',
  description:
    'Convierte tu salario entre por hora, diario, semanal, quincenal, mensual y anual. Convertidor de sueldo gratis y sin registro.',
  keywords:
    'calculadora de salario, convertidor de sueldo, salario por hora, salario mensual, salario anual, conversión salarial',
  openGraph: {
    title: 'Calculadora de Salario Gratis',
    description:
      'Convierte tu sueldo entre diferentes frecuencias de pago de forma instantánea.',
    url: 'https://calcfree.org/es/calculadoras/salario',
  },
  alternates: {
    canonical: 'https://calcfree.org/es/calculadoras/salario',
    languages: {
      en: 'https://calcfree.org/calculators/salary',
      es: 'https://calcfree.org/es/calculadoras/salario',
    },
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

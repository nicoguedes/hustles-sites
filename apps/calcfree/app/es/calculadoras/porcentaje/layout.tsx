import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Calculadora de Porcentaje Gratis',
  description:
    'Calcula porcentajes de forma rápida: cuánto es X% de Y, qué porcentaje es un número de otro y variación porcentual. Sin registro.',
  keywords:
    'calculadora de porcentaje, calcular porcentaje, porcentaje de un número, cambio porcentual, variación porcentual',
  openGraph: {
    title: 'Calculadora de Porcentaje Gratis',
    description:
      'Calcula porcentajes de forma rápida y sencilla con tres modos de cálculo.',
    url: 'https://calcfree.org/es/calculadoras/porcentaje',
  },
  alternates: {
    canonical: 'https://calcfree.org/es/calculadoras/porcentaje',
    languages: {
      en: 'https://calcfree.org/calculators/percentage',
      es: 'https://calcfree.org/es/calculadoras/porcentaje',
    },
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

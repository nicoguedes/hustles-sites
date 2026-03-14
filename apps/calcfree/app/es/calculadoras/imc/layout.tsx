import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Calculadora de IMC Gratis — Índice de Masa Corporal',
  description:
    'Calcula tu Índice de Masa Corporal (IMC) de forma gratuita. Descubre si tu peso está en el rango saludable según la OMS.',
  keywords:
    'calculadora de IMC, índice de masa corporal, calcular IMC, peso ideal, IMC saludable, calculadora de peso',
  openGraph: {
    title: 'Calculadora de IMC Gratis — Índice de Masa Corporal',
    description:
      'Calcula tu IMC y descubre en qué categoría se encuentra tu peso.',
    url: 'https://calcfree.org/es/calculadoras/imc',
  },
  alternates: {
    canonical: 'https://calcfree.org/es/calculadoras/imc',
    languages: {
      en: 'https://calcfree.org/calculators/bmi',
      es: 'https://calcfree.org/es/calculadoras/imc',
    },
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

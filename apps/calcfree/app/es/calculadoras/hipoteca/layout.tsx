import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Calculadora de Hipoteca Gratis',
  description:
    'Simula tu hipoteca: calcula la cuota mensual, el total de intereses y consulta la tabla de amortización completa. Simulador hipotecario gratis.',
  keywords:
    'calculadora de hipoteca, simulador hipotecario, cuota hipoteca, tabla de amortización hipoteca, préstamo hipotecario',
  openGraph: {
    title: 'Calculadora de Hipoteca Gratis',
    description:
      'Simula tu hipoteca con cuota mensual, intereses y tabla de amortización.',
    url: 'https://calcfree.org/es/calculadoras/hipoteca',
  },
  alternates: {
    canonical: 'https://calcfree.org/es/calculadoras/hipoteca',
    languages: {
      en: 'https://calcfree.org/calculators/loan',
      es: 'https://calcfree.org/es/calculadoras/hipoteca',
    },
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

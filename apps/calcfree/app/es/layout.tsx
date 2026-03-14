import type { Metadata } from 'next';
import { EsHeader } from './components/EsHeader';
import { EsFooter } from './components/EsFooter';

export const metadata: Metadata = {
  title: {
    default: 'CalcFree — Calculadoras Online Gratis',
    template: '%s | CalcFree España',
  },
  description:
    'Calculadoras online gratis para finanzas, salarios, préstamos y mucho más. Rápidas, precisas, sin registro.',
  keywords:
    'calculadora online, calculadora gratis, calculadora de interés compuesto, calculadora de préstamo, calculadora de hipoteca, calculadora de porcentaje, calculadora de salario, calculadora de IMC',
  openGraph: {
    title: 'CalcFree — Calculadoras Online Gratis',
    description:
      'Calculadoras online gratis para finanzas, salarios, préstamos y mucho más.',
    url: 'https://calcfree.org/es',
    siteName: 'CalcFree España',
    locale: 'es_ES',
    type: 'website',
  },
  alternates: {
    canonical: 'https://calcfree.org/es',
    languages: {
      en: 'https://calcfree.org',
      'pt-BR': 'https://calcfree.org/pt-br',
      es: 'https://calcfree.org/es',
      de: 'https://calcfree.org/de',
      fr: 'https://calcfree.org/fr',
    },
  },
};

export default function EsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div lang="es">
      <EsHeader />
      <main className="flex-1">{children}</main>
      <EsFooter />
    </div>
  );
}

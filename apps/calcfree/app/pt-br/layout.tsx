import type { Metadata } from 'next';
import { PtBrHeader } from './components/PtBrHeader';
import { PtBrFooter } from './components/PtBrFooter';

export const metadata: Metadata = {
  title: {
    default: 'CalcFree — Calculadoras Online Grátis',
    template: '%s | CalcFree Brasil',
  },
  description:
    'Calculadoras online grátis para finanças, impostos, trabalhista e muito mais. Rápido, preciso, sem cadastro.',
  keywords:
    'calculadora online, calculadora grátis, calculadora INSS, calculadora imposto de renda, calculadora rescisão, simulador financiamento',
  openGraph: {
    title: 'CalcFree — Calculadoras Online Grátis',
    description:
      'Calculadoras online grátis para finanças, impostos, trabalhista e muito mais.',
    url: 'https://calcfree.org/pt-br',
    siteName: 'CalcFree Brasil',
    locale: 'pt_BR',
    type: 'website',
  },
  alternates: {
    canonical: 'https://calcfree.org/pt-br',
    languages: {
      en: 'https://calcfree.org',
      'pt-BR': 'https://calcfree.org/pt-br',
      es: 'https://calcfree.org/es',
      de: 'https://calcfree.org/de',
      fr: 'https://calcfree.org/fr',
    },
  },
};

export default function PtBrLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div lang="pt-BR">
      <PtBrHeader />
      <main className="flex-1">{children}</main>
      <PtBrFooter />
    </div>
  );
}

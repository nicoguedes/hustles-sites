import type { Metadata } from 'next';
import { OG_DEFAULTS, twitterCard } from '../../lib/seo';

export const metadata: Metadata = {
  title: 'Calculadora de IMC Online Grátis - Índice Massa Corporal OMS | GeradorFacil',
  description:
    'Calcule seu IMC pela fórmula peso/altura² da OMS e veja a classificação oficial. Sem cadastro, processamento 100% local no navegador, 100% grátis.',
  keywords: [
    'calculadora de imc',
    'imc online',
    'índice de massa corporal',
    'calcular imc',
    'tabela imc oms',
    'classificação imc',
    'sobrepeso obesidade',
  ],
  alternates: {
    canonical: 'https://geradorfacil.com/calculadoras/imc',
  },
  openGraph: {
    ...OG_DEFAULTS,
    title: 'Calculadora de IMC Online Grátis - Índice Massa Corporal OMS',
    description:
      'Calcule o IMC pela fórmula da OMS e veja a classificação. Gratuito, sem cadastro, 100% local.',
    url: 'https://geradorfacil.com/calculadoras/imc',
  },
  twitter: twitterCard(
    'Calculadora de IMC Online Grátis - Índice Massa Corporal OMS',
    'Calcule o IMC pela fórmula da OMS e veja a classificação. Gratuito, sem cadastro, 100% local.'
  ),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

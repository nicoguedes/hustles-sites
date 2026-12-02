import type { Metadata } from 'next';
import { OG_DEFAULTS, twitterCard } from '../../lib/seo';

export const metadata: Metadata = {
  title: 'O que é IMC e Como Calcular - Fórmula e Tabela da OMS | GeradorFacil',
  description:
    'Aprenda a calcular o IMC pela fórmula peso/altura². Veja a tabela oficial da OMS, limitações do índice e quando consultar um médico.',
  keywords: [
    'o que é imc',
    'como calcular imc',
    'fórmula imc',
    'tabela imc oms',
    'classificação imc',
    'índice de massa corporal',
    'sobrepeso obesidade',
  ],
  alternates: {
    canonical: 'https://geradorfacil.com/guia/o-que-e-imc-como-calcular',
  },
  openGraph: {
    ...OG_DEFAULTS,
    title: 'O que é IMC e Como Calcular - Fórmula e Tabela da OMS',
    description:
      'Calcule o IMC pela fórmula peso/altura². Veja a tabela da OMS e as limitações do índice.',
    url: 'https://geradorfacil.com/guia/o-que-e-imc-como-calcular',
    type: 'article',
  },
  twitter: twitterCard(
    'O que é IMC e Como Calcular - Fórmula e Tabela da OMS',
    'Calcule o IMC pela fórmula peso/altura². Veja a tabela da OMS e as limitações do índice.'
  ),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

import type { Metadata } from 'next';
import { OG_DEFAULTS, twitterCard } from '../lib/seo';

export const metadata: Metadata = {
  // absolute: evita que o template do layout raiz duplique o "| GeradorFacil"
  title: { absolute: 'Calculadoras Online Grátis - Juros, IMC, PJ vs CLT | GeradorFacil' },
  description:
    'Calculadoras online gratuitas: juros compostos, IMC, comparação PJ vs CLT, sorteio de números e mais. Sem cadastro, processamento 100% local.',
  keywords: [
    'calculadoras online',
    'calculadora de juros compostos',
    'calculadora de imc',
    'calculadora pj vs clt',
    'calcular juros',
    'calcular imc',
    'sorteador de números',
  ],
  alternates: {
    canonical: 'https://geradorfacil.com/calculadoras',
  },
  openGraph: {
    ...OG_DEFAULTS,
    title: 'Calculadoras Online Grátis - Juros, IMC, PJ vs CLT',
    description:
      'Calculadoras de juros compostos, IMC, PJ vs CLT e sorteio. Gratuito, sem cadastro, 100% local.',
    url: 'https://geradorfacil.com/calculadoras',
  },
  twitter: twitterCard(
    'Calculadoras Online Grátis - Juros, IMC, PJ vs CLT',
    'Calculadoras de juros compostos, IMC, PJ vs CLT e sorteio. Gratuito, sem cadastro, 100% local.'
  ),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

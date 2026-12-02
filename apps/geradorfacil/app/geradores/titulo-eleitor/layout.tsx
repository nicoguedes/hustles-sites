import type { Metadata } from 'next';
import { OG_DEFAULTS, twitterCard } from '../../lib/seo';

export const metadata: Metadata = {
  title: 'Gerador de Título de Eleitor Online Grátis - Válidos para Testes | GeradorFacil',
  description:
    'Gere títulos de eleitor válidos pelo algoritmo módulo 11 do TSE. Ideal para QA e testes de software, sem cadastro, processamento 100% local.',
  keywords: [
    'gerador de título de eleitor',
    'gerar título de eleitor',
    'título de eleitor para teste',
    'título eleitoral online',
    'gerador título eleitoral',
    'tse',
    'algoritmo módulo 11',
  ],
  alternates: {
    canonical: 'https://geradorfacil.com/geradores/titulo-eleitor',
  },
  openGraph: {
    ...OG_DEFAULTS,
    title: 'Gerador de Título de Eleitor Online Grátis - Válidos para Testes',
    description: 'Gere títulos de eleitor válidos pelo módulo 11 do TSE. Gratuito, sem cadastro, 100% local.',
    url: 'https://geradorfacil.com/geradores/titulo-eleitor',
  },
  twitter: twitterCard(
    'Gerador de Título de Eleitor Online Grátis - Válidos para Testes',
    'Gere títulos de eleitor válidos pelo módulo 11 do TSE. Gratuito, sem cadastro, 100% local.'
  ),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

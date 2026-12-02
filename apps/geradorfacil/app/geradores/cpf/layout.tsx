import type { Metadata } from 'next';
import { OG_DEFAULTS, twitterCard } from '../../lib/seo';

export const metadata: Metadata = {
  title: 'Gerador de CPF Online Grátis - Números Válidos para Testes | GeradorFacil',
  description:
    'Gere CPFs online válidos pelo algoritmo módulo 11 da Receita Federal. Gratuito, sem cadastro, processamento 100% local no navegador.',
  keywords: [
    'gerador de cpf',
    'gerar cpf válido',
    'cpf para teste',
    'cpf online',
    'gerador de cpf grátis',
    'cpf válido para teste',
    'algoritmo módulo 11',
  ],
  alternates: {
    canonical: 'https://geradorfacil.com/geradores/cpf',
  },
  openGraph: {
    ...OG_DEFAULTS,
    title: 'Gerador de CPF Online Grátis - Números Válidos para Testes',
    description:
      'Gere CPFs válidos pelo algoritmo módulo 11 da Receita Federal. Gratuito, sem cadastro, 100% local.',
    url: 'https://geradorfacil.com/geradores/cpf',
  },
  twitter: twitterCard(
    'Gerador de CPF Online Grátis - Números Válidos para Testes',
    'Gere CPFs válidos pelo algoritmo módulo 11 da Receita Federal. Gratuito, sem cadastro, 100% local.'
  ),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

import type { Metadata } from 'next';
import { OG_DEFAULTS, twitterCard } from '../../lib/seo';

export const metadata: Metadata = {
  title: 'Gerador de CNPJ Online Grátis - Números Válidos para Testes | GeradorFacil',
  description:
    'Gere CNPJs válidos pelo algoritmo módulo 11 da Receita Federal. Com ou sem formatação, sem cadastro, processamento 100% local no navegador.',
  keywords: [
    'gerador de cnpj',
    'gerar cnpj válido',
    'cnpj para teste',
    'cnpj online',
    'gerador de cnpj grátis',
    'algoritmo módulo 11',
    'receita federal',
  ],
  alternates: {
    canonical: 'https://geradorfacil.com/geradores/cnpj',
  },
  openGraph: {
    ...OG_DEFAULTS,
    title: 'Gerador de CNPJ Online Grátis - Números Válidos para Testes',
    description: 'Gere CNPJs válidos pelo algoritmo módulo 11. Gratuito, sem cadastro, 100% local.',
    url: 'https://geradorfacil.com/geradores/cnpj',
  },
  twitter: twitterCard(
    'Gerador de CNPJ Online Grátis - Números Válidos para Testes',
    'Gere CNPJs válidos pelo algoritmo módulo 11. Gratuito, sem cadastro, 100% local.'
  ),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

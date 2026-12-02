import type { Metadata } from 'next';
import { OG_DEFAULTS, twitterCard } from '../../lib/seo';

export const metadata: Metadata = {
  title: 'Gerador de CNH Online Grátis - Números Válidos para Testes | GeradorFacil',
  description:
    'Gere CNHs válidas com dígito verificador oficial do Denatran. Ideal para QA e testes, sem cadastro, processamento 100% local no navegador.',
  keywords: [
    'gerador de cnh',
    'gerar cnh válida',
    'cnh para teste',
    'cnh online',
    'gerador de cnh grátis',
    'cnh válida para teste',
    'carteira de habilitação gerador',
    'denatran',
  ],
  alternates: {
    canonical: 'https://geradorfacil.com/geradores/cnh',
  },
  openGraph: {
    ...OG_DEFAULTS,
    title: 'Gerador de CNH Online Grátis - Números Válidos para Testes',
    description: 'Gere CNHs válidas com dígito verificador do Denatran. Gratuito, sem cadastro, 100% local.',
    url: 'https://geradorfacil.com/geradores/cnh',
  },
  twitter: twitterCard(
    'Gerador de CNH Online Grátis - Números Válidos para Testes',
    'Gere CNHs válidas com dígito verificador do Denatran. Gratuito, sem cadastro, 100% local.'
  ),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

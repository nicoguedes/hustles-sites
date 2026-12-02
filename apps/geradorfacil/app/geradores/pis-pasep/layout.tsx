import type { Metadata } from 'next';
import { OG_DEFAULTS, twitterCard } from '../../lib/seo';

export const metadata: Metadata = {
  title: 'Gerador de PIS/PASEP Online Grátis - Números Válidos | GeradorFacil',
  description:
    'Gere PIS/PASEP/NIT válidos pelo algoritmo módulo 11 da Caixa Econômica. Ideal para testes de software, sem cadastro, processamento 100% local.',
  keywords: [
    'gerador de pis',
    'gerar pis válido',
    'pis para teste',
    'gerador de pasep',
    'gerador pis online',
    'pis pasep válido',
    'nit gerador',
    'algoritmo módulo 11',
  ],
  alternates: {
    canonical: 'https://geradorfacil.com/geradores/pis-pasep',
  },
  openGraph: {
    ...OG_DEFAULTS,
    title: 'Gerador de PIS/PASEP Online Grátis - Números Válidos',
    description: 'Gere PIS/PASEP/NIT válidos pelo módulo 11. Gratuito, sem cadastro, 100% local.',
    url: 'https://geradorfacil.com/geradores/pis-pasep',
  },
  twitter: twitterCard(
    'Gerador de PIS/PASEP Online Grátis - Números Válidos',
    'Gere PIS/PASEP/NIT válidos pelo módulo 11. Gratuito, sem cadastro, 100% local.'
  ),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

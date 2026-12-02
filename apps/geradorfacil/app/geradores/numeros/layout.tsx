import type { Metadata } from 'next';
import { OG_DEFAULTS, twitterCard } from '../../lib/seo';

export const metadata: Metadata = {
  title: 'Gerador de Números Aleatórios Online Grátis - Random com Intervalo | GeradorFacil',
  description:
    'Gere números aleatórios online com intervalo mínimo e máximo, ordenação e controle de duplicatas. Sem cadastro, processamento 100% local.',
  keywords: [
    'gerador de números aleatórios',
    'número aleatório online',
    'gerar número aleatório',
    'sortear números',
    'números randômicos',
    'gerador de números',
    'random number generator',
    'número aleatório com intervalo',
  ],
  alternates: {
    canonical: 'https://geradorfacil.com/geradores/numeros',
  },
  openGraph: {
    ...OG_DEFAULTS,
    title: 'Gerador de Números Aleatórios Online Grátis - Random com Intervalo',
    description: 'Gere números aleatórios com intervalo personalizado. Gratuito, sem cadastro, 100% local.',
    url: 'https://geradorfacil.com/geradores/numeros',
  },
  twitter: twitterCard(
    'Gerador de Números Aleatórios Online Grátis - Random com Intervalo',
    'Gere números aleatórios com intervalo personalizado. Gratuito, sem cadastro, 100% local.'
  ),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

import type { Metadata } from 'next';
import { OG_DEFAULTS, twitterCard } from '../../lib/seo';

export const metadata: Metadata = {
  title: 'Gerador de Inscrição Estadual Online Grátis - Válida por Estado | GeradorFacil',
  description:
    'Gere inscrições estaduais válidas com dígito verificador por estado (SP, RJ, MG e mais). Sem cadastro, processamento 100% local no navegador.',
  keywords: [
    'gerador de inscrição estadual',
    'gerar inscrição estadual válida',
    'inscrição estadual para teste',
    'inscrição estadual sp',
    'gerador ie online',
    'inscrição estadual fictícia',
    'gerador ie grátis',
    'ie por estado',
  ],
  alternates: {
    canonical: 'https://geradorfacil.com/geradores/inscricao-estadual',
  },
  openGraph: {
    ...OG_DEFAULTS,
    title: 'Gerador de Inscrição Estadual Online Grátis - Válida por Estado',
    description: 'Gere IEs válidas por estado com dígito verificador. Gratuito, sem cadastro, 100% local.',
    url: 'https://geradorfacil.com/geradores/inscricao-estadual',
  },
  twitter: twitterCard(
    'Gerador de Inscrição Estadual Online Grátis - Válida por Estado',
    'Gere IEs válidas por estado com dígito verificador. Gratuito, sem cadastro, 100% local.'
  ),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

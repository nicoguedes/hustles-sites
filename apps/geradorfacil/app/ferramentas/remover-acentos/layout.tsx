import type { Metadata } from 'next';
import { OG_DEFAULTS, twitterCard } from '../../lib/seo';

export const metadata: Metadata = {
  title: 'Remover Acentos Online Grátis - Texto sem Acentuação | GeradorFacil',
  description:
    'Remova acentos, cedilhas e caracteres especiais de textos em português usando normalização Unicode NFD. Sem cadastro, 100% local no navegador.',
  keywords: [
    'remover acentos',
    'tirar acentos online',
    'remover acentuação',
    'texto sem acento',
    'remover cedilha',
    'normalizar texto',
    'remover caracteres especiais',
    'unicode nfd',
  ],
  alternates: {
    canonical: 'https://geradorfacil.com/ferramentas/remover-acentos',
  },
  openGraph: {
    ...OG_DEFAULTS,
    title: 'Remover Acentos Online Grátis - Texto sem Acentuação',
    description: 'Remova acentos e caracteres especiais via Unicode NFD. Gratuito, sem cadastro, 100% local.',
    url: 'https://geradorfacil.com/ferramentas/remover-acentos',
  },
  twitter: twitterCard(
    'Remover Acentos Online Grátis - Texto sem Acentuação',
    'Remova acentos e caracteres especiais via Unicode NFD. Gratuito, sem cadastro, 100% local.'
  ),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

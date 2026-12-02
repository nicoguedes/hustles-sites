import type { Metadata } from 'next';
import { OG_DEFAULTS, twitterCard } from '../../lib/seo';

export const metadata: Metadata = {
  title: 'Gerador de Senha Online Grátis - Senhas Fortes e Seguras | GeradorFacil',
  description:
    'Crie senhas fortes e aleatórias com letras, números e símbolos. Sem cadastro, processamento 100% local no navegador, 100% grátis.',
  keywords: [
    'gerador de senha',
    'gerar senha segura',
    'senha forte',
    'gerador de senha online',
    'criar senha segura',
    'senha aleatória',
    'gerador senha grátis',
  ],
  alternates: {
    canonical: 'https://geradorfacil.com/geradores/senha',
  },
  openGraph: {
    ...OG_DEFAULTS,
    title: 'Gerador de Senha Online Grátis - Senhas Fortes e Seguras',
    description: 'Crie senhas fortes e aleatórias. Gratuito, sem cadastro, processamento 100% local.',
    url: 'https://geradorfacil.com/geradores/senha',
  },
  twitter: twitterCard(
    'Gerador de Senha Online Grátis - Senhas Fortes e Seguras',
    'Crie senhas fortes e aleatórias. Gratuito, sem cadastro, processamento 100% local.'
  ),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

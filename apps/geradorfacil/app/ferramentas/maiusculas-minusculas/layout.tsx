import type { Metadata } from 'next';
import { OG_DEFAULTS, twitterCard } from '../../lib/seo';

export const metadata: Metadata = {
  title: 'Maiúsculas e Minúsculas Online Grátis - Conversor de Caixa | GeradorFacil',
  description:
    'Converta textos para MAIÚSCULAS, minúsculas, Título e aLtErNaDo instantaneamente. Sem cadastro, processamento 100% local no navegador.',
  keywords: [
    'conversor maiúsculas minúsculas',
    'converter texto maiúscula',
    'texto maiúsculo online',
    'converter para minúscula',
    'capitalizar texto',
    'case converter português',
    'transformar texto',
  ],
  alternates: {
    canonical: 'https://geradorfacil.com/ferramentas/maiusculas-minusculas',
  },
  openGraph: {
    ...OG_DEFAULTS,
    title: 'Maiúsculas e Minúsculas Online Grátis - Conversor de Caixa',
    description: 'Converta textos para MAIÚSCULAS, minúsculas e mais. Gratuito, sem cadastro, 100% local.',
    url: 'https://geradorfacil.com/ferramentas/maiusculas-minusculas',
  },
  twitter: twitterCard(
    'Maiúsculas e Minúsculas Online Grátis - Conversor de Caixa',
    'Converta textos para MAIÚSCULAS, minúsculas e mais. Gratuito, sem cadastro, 100% local.'
  ),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

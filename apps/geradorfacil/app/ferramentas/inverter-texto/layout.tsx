import type { Metadata } from 'next';
import { OG_DEFAULTS, twitterCard } from '../../lib/seo';

export const metadata: Metadata = {
  title: 'Inverter Texto Online Grátis - Espelhar Palavras e Frases | GeradorFacil',
  description:
    'Inverta caracteres, palavras ou linhas de qualquer texto instantaneamente. Sem cadastro, processamento 100% local no navegador, 100% grátis.',
  keywords: [
    'inverter texto',
    'texto invertido',
    'espelhar texto',
    'texto ao contrário',
    'inverter palavras',
    'inverter frases',
    'texto reverso',
  ],
  alternates: {
    canonical: 'https://geradorfacil.com/ferramentas/inverter-texto',
  },
  openGraph: {
    ...OG_DEFAULTS,
    title: 'Inverter Texto Online Grátis - Espelhar Palavras e Frases',
    description: 'Inverta caracteres, palavras ou linhas. Gratuito, sem cadastro, 100% local.',
    url: 'https://geradorfacil.com/ferramentas/inverter-texto',
  },
  twitter: twitterCard(
    'Inverter Texto Online Grátis - Espelhar Palavras e Frases',
    'Inverta caracteres, palavras ou linhas. Gratuito, sem cadastro, 100% local.'
  ),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

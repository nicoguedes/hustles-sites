import type { Metadata } from 'next';
import { OG_DEFAULTS, twitterCard } from '../../lib/seo';

export const metadata: Metadata = {
  title: 'Contador de Caracteres Online Grátis - Palavras e Linhas | GeradorFacil',
  description:
    'Conte caracteres, palavras, frases e parágrafos em tempo real com limites para Twitter e Instagram. Sem cadastro, processamento 100% local.',
  keywords: [
    'contador de caracteres',
    'contar palavras online',
    'contar caracteres',
    'contador de palavras',
    'limite twitter',
    'limite instagram',
    'contar letras',
  ],
  alternates: {
    canonical: 'https://geradorfacil.com/ferramentas/contador-caracteres',
  },
  openGraph: {
    ...OG_DEFAULTS,
    title: 'Contador de Caracteres Online Grátis - Palavras e Linhas',
    description: 'Conte caracteres, palavras e parágrafos em tempo real. Gratuito, sem cadastro, 100% local.',
    url: 'https://geradorfacil.com/ferramentas/contador-caracteres',
  },
  twitter: twitterCard(
    'Contador de Caracteres Online Grátis - Palavras e Linhas',
    'Conte caracteres, palavras e parágrafos em tempo real. Gratuito, sem cadastro, 100% local.'
  ),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

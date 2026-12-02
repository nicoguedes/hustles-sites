import type { Metadata } from 'next';
import { OG_DEFAULTS, twitterCard } from '../../lib/seo';

export const metadata: Metadata = {
  title: 'Ordem Alfabética Online Grátis - Ordenar Lista de Palavras | GeradorFacil',
  description:
    'Ordene listas de palavras, nomes ou itens em ordem alfabética crescente ou decrescente, com remoção de duplicatas. Sem cadastro, 100% local.',
  keywords: [
    'ordem alfabética',
    'ordenar texto online',
    'ordenar lista alfabeticamente',
    'ordem alfabética online',
    'organizar palavras',
    'ordenar nomes',
    'classificar lista',
    'ordem crescente decrescente',
  ],
  alternates: {
    canonical: 'https://geradorfacil.com/ferramentas/ordem-alfabetica',
  },
  openGraph: {
    ...OG_DEFAULTS,
    title: 'Ordem Alfabética Online Grátis - Ordenar Lista de Palavras',
    description: 'Ordene listas em ordem alfabética crescente ou decrescente. Gratuito, sem cadastro, 100% local.',
    url: 'https://geradorfacil.com/ferramentas/ordem-alfabetica',
  },
  twitter: twitterCard(
    'Ordem Alfabética Online Grátis - Ordenar Lista de Palavras',
    'Ordene listas em ordem alfabética crescente ou decrescente. Gratuito, sem cadastro, 100% local.'
  ),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

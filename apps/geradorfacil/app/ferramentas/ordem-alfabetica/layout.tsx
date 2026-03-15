import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Ordenar Texto em Ordem Alfabética Online',
  description:
    'Ordene listas de palavras, nomes ou itens em ordem alfabética online. Opções para crescente, decrescente, remover duplicatas e linhas vazias.',
  keywords: [
    'ordem alfabética',
    'ordenar texto online',
    'ordenar lista alfabeticamente',
    'ordem alfabética online',
    'organizar palavras',
    'ordenar nomes',
    'classificar lista',
  ],
  openGraph: {
    title: 'Ordenar Texto em Ordem Alfabética Online',
    description: 'Ordene listas de palavras e nomes em ordem alfabética online.',
    url: 'https://geradorfacil.com/ferramentas/ordem-alfabetica',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

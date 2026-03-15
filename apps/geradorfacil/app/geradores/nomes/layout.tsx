import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Gerador de Nomes Brasileiros Aleatórios Online',
  description:
    'Gere nomes brasileiros aleatórios para personagens, jogos, testes e projetos. Escolha gênero, quantidade e gere nomes completos com sobrenomes realistas.',
  keywords: [
    'gerador de nomes',
    'nomes brasileiros aleatórios',
    'gerador de nomes fictícios',
    'nomes aleatórios brasileiros',
    'gerar nomes para personagens',
    'nomes falsos brasileiros',
    'gerador de nomes completos',
  ],
  openGraph: {
    title: 'Gerador de Nomes Brasileiros Aleatórios Online',
    description: 'Gere nomes brasileiros aleatórios para personagens, jogos e projetos.',
    url: 'https://geradorfacil.com/geradores/nomes',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

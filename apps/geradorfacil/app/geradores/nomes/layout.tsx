import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Gerador de Nomes Brasileiros Online Grátis - Aleatórios para Personagens | GeradorFacil',
  description:
    'Gere nomes brasileiros aleatórios completos com sobrenome, masculinos ou femininos. Sem cadastro, processamento 100% local, 100% grátis.',
  keywords: [
    'gerador de nomes',
    'nomes brasileiros aleatórios',
    'gerador de nomes fictícios',
    'nomes aleatórios brasileiros',
    'gerar nomes para personagens',
    'nomes brasileiros completos',
    'gerador de nomes completos',
  ],
  alternates: {
    canonical: 'https://geradorfacil.com/geradores/nomes',
  },
  openGraph: {
    title: 'Gerador de Nomes Brasileiros Online Grátis - Aleatórios para Personagens',
    description: 'Gere nomes brasileiros aleatórios para personagens, jogos e testes. Gratuito, sem cadastro.',
    url: 'https://geradorfacil.com/geradores/nomes',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

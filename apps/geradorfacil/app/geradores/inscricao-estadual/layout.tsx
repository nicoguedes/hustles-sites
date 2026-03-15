import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Gerador de Inscrição Estadual Válida Online Grátis',
  description:
    'Gere números de Inscrição Estadual válidos para testes e desenvolvimento. Gerador online, gratuito e rápido. Suporte ao formato de São Paulo e outros estados.',
  keywords: [
    'gerador de inscrição estadual',
    'gerar inscrição estadual válida',
    'inscrição estadual para teste',
    'inscrição estadual sp',
    'gerador ie online',
    'inscrição estadual fictícia',
    'gerador ie grátis',
  ],
  openGraph: {
    title: 'Gerador de Inscrição Estadual Válida Online Grátis',
    description: 'Gere números de Inscrição Estadual válidos para testes e desenvolvimento.',
    url: 'https://geradorfacil.com/geradores/inscricao-estadual',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

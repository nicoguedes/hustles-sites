import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Gerador de CNH Válida Online Grátis',
  description:
    'Gere números de CNH (Carteira Nacional de Habilitação) válidos para testes e desenvolvimento. Gerador de CNH online, gratuito e rápido.',
  keywords: [
    'gerador de cnh',
    'gerar cnh válida',
    'cnh para teste',
    'cnh falsa',
    'gerar cnh online',
    'gerador de cnh grátis',
    'cnh válida para teste',
    'carteira de habilitação gerador',
  ],
  openGraph: {
    title: 'Gerador de CNH Válida Online Grátis',
    description: 'Gere números de CNH válidos para testes e desenvolvimento.',
    url: 'https://geradorfacil.com/geradores/cnh',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

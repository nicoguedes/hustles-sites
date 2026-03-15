import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Gerador de RENAVAM Válido Online Grátis',
  description:
    'Gere números de RENAVAM válidos para testes e desenvolvimento. Gerador de RENAVAM online, gratuito e rápido.',
  keywords: [
    'gerador de renavam',
    'gerar renavam válido',
    'renavam para teste',
    'renavam falso',
    'gerar renavam online',
    'gerador de renavam grátis',
    'renavam válido para teste',
    'registro de veículo gerador',
  ],
  openGraph: {
    title: 'Gerador de RENAVAM Válido Online Grátis',
    description: 'Gere números de RENAVAM válidos para testes e desenvolvimento.',
    url: 'https://geradorfacil.com/geradores/renavam',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

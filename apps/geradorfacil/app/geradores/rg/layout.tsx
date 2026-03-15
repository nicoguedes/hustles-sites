import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Gerador de RG Válido Online Grátis',
  description:
    'Gere números de RG (Registro Geral) válidos para testes e desenvolvimento. Gerador de RG online, gratuito e rápido. Com ou sem formatação.',
  keywords: [
    'gerador de rg',
    'gerar rg válido',
    'rg para teste',
    'rg falso',
    'gerar rg online',
    'gerador de rg grátis',
    'rg válido para teste',
    'registro geral gerador',
  ],
  openGraph: {
    title: 'Gerador de RG Válido Online Grátis',
    description: 'Gere números de RG válidos para testes e desenvolvimento.',
    url: 'https://geradorfacil.com/geradores/rg',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Gerador de PIS/PASEP Válido Online Grátis',
  description:
    'Gere números de PIS/PASEP válidos para testes e desenvolvimento. Gerador de PIS/PASEP online, gratuito e rápido. Com ou sem formatação.',
  keywords: [
    'gerador de pis',
    'gerar pis válido',
    'pis para teste',
    'gerador de pasep',
    'gerar pis online',
    'gerador de pis grátis',
    'pis pasep válido para teste',
    'nit gerador',
  ],
  openGraph: {
    title: 'Gerador de PIS/PASEP Válido Online Grátis',
    description: 'Gere números de PIS/PASEP válidos para testes e desenvolvimento.',
    url: 'https://geradorfacil.com/geradores/pis-pasep',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Gerador de CNPJ Válido Online Grátis',
  description:
    'Gere números de CNPJ válidos para testes e desenvolvimento. Gerador de CNPJ online, gratuito e rápido. Com ou sem formatação.',
  keywords: [
    'gerador de cnpj',
    'gerar cnpj válido',
    'cnpj para teste',
    'cnpj falso',
    'gerar cnpj online',
    'gerador de cnpj grátis',
  ],
  openGraph: {
    title: 'Gerador de CNPJ Válido Online Grátis',
    description: 'Gere números de CNPJ válidos para testes e desenvolvimento.',
    url: 'https://geradorfacil.com/geradores/cnpj',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

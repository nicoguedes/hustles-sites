import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Gerador de CEP Válido Online Grátis',
  description:
    'Gere números de CEP válidos para testes e desenvolvimento. Código postal brasileiro com informação de região. Gerador online e gratuito.',
  keywords: [
    'gerador de cep',
    'gerar cep válido',
    'cep para teste',
    'cep falso',
    'gerar cep online',
    'gerador de cep grátis',
    'código postal brasileiro',
  ],
  openGraph: {
    title: 'Gerador de CEP Válido Online Grátis',
    description: 'Gere números de CEP válidos para testes e desenvolvimento.',
    url: 'https://geradorfacil.com/geradores/cep',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

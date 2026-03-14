import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Gerador de CPF Válido Online Grátis',
  description:
    'Gere números de CPF válidos para testes e desenvolvimento. Gerador de CPF online, gratuito e rápido. Com ou sem formatação.',
  keywords: [
    'gerador de cpf',
    'gerar cpf válido',
    'cpf para teste',
    'cpf falso',
    'gerar cpf online',
    'gerador de cpf grátis',
    'cpf válido para teste',
  ],
  openGraph: {
    title: 'Gerador de CPF Válido Online Grátis',
    description: 'Gere números de CPF válidos para testes e desenvolvimento.',
    url: 'https://geradorfacil.com/geradores/cpf',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

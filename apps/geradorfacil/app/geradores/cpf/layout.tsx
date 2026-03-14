import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Gerador de CPF Valido Online Gratis',
  description:
    'Gere numeros de CPF validos para testes e desenvolvimento. Gerador de CPF online, gratuito e rapido. Com ou sem formatacao.',
  keywords: [
    'gerador de cpf',
    'gerar cpf valido',
    'cpf para teste',
    'cpf falso',
    'gerar cpf online',
    'gerador de cpf gratis',
    'cpf valido para teste',
  ],
  openGraph: {
    title: 'Gerador de CPF Valido Online Gratis',
    description: 'Gere numeros de CPF validos para testes e desenvolvimento.',
    url: 'https://geradorfacil.com/geradores/cpf',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Gerador de CNPJ Valido Online Gratis',
  description:
    'Gere numeros de CNPJ validos para testes e desenvolvimento. Gerador de CNPJ online, gratuito e rapido. Com ou sem formatacao.',
  keywords: [
    'gerador de cnpj',
    'gerar cnpj valido',
    'cnpj para teste',
    'cnpj falso',
    'gerar cnpj online',
    'gerador de cnpj gratis',
  ],
  openGraph: {
    title: 'Gerador de CNPJ Valido Online Gratis',
    description: 'Gere numeros de CNPJ validos para testes e desenvolvimento.',
    url: 'https://geradorfacil.com/geradores/cnpj',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

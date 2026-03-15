import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Conversor de Maiúsculas e Minúsculas Online',
  description:
    'Converta textos para MAIÚSCULAS, minúsculas, Título, Primeira Maiúscula e aLtErNaDo online gratuitamente. Ferramenta rápida e fácil.',
  keywords: [
    'conversor maiúsculas minúsculas',
    'converter texto maiúscula',
    'texto maiúsculo online',
    'converter para minúscula',
    'capitalizar texto',
    'case converter português',
    'transformar texto',
  ],
  openGraph: {
    title: 'Conversor de Maiúsculas e Minúsculas Online',
    description: 'Converta textos para MAIÚSCULAS, minúsculas, Título e mais.',
    url: 'https://geradorfacil.com/ferramentas/maiusculas-minusculas',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

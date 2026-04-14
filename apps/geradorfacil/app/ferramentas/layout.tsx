import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Ferramentas de Texto Online Grátis - Contador, Conversor | GeradorFacil',
  description:
    'Ferramentas de texto online: contador de caracteres, conversor de maiúsculas, remover acentos, inverter, ordenar e mais. Sem cadastro, 100% local.',
  keywords: [
    'ferramentas de texto',
    'contador de caracteres',
    'conversor maiúsculas minúsculas',
    'remover acentos',
    'inverter texto',
    'ordem alfabética',
    'número por extenso',
  ],
  alternates: {
    canonical: 'https://geradorfacil.com/ferramentas',
  },
  openGraph: {
    title: 'Ferramentas de Texto Online Grátis - Contador, Conversor',
    description:
      'Ferramentas de texto: contar, converter, ordenar, inverter. Gratuito, sem cadastro, 100% local.',
    url: 'https://geradorfacil.com/ferramentas',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

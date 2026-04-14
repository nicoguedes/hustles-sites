import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Número por Extenso Online Grátis - Conversor para Português | GeradorFacil',
  description:
    'Converta números inteiros, decimais e valores em reais para texto por extenso em português. Ideal para cheques e contratos, 100% local e grátis.',
  keywords: [
    'número por extenso',
    'número por extenso online',
    'escrever número por extenso',
    'converter número para extenso',
    'valor por extenso',
    'número por extenso em português',
    'extenso de número',
    'real por extenso',
  ],
  alternates: {
    canonical: 'https://geradorfacil.com/ferramentas/numero-extenso',
  },
  openGraph: {
    title: 'Número por Extenso Online Grátis - Conversor para Português',
    description: 'Converta números para texto por extenso em português. Gratuito, sem cadastro, 100% local.',
    url: 'https://geradorfacil.com/ferramentas/numero-extenso',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

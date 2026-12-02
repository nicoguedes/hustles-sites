import type { Metadata } from 'next';
import { OG_DEFAULTS, twitterCard } from '../../lib/seo';

export const metadata: Metadata = {
  title: 'Número por Extenso: Valor em Reais para Cheque e Contrato | GeradorFacil',
  description:
    'Escreva números e valores em reais por extenso na hora: R$ 1.500,00 = mil e quinhentos reais. Com centavos, até trilhões. Ideal para cheques, contratos e recibos. Grátis.',
  keywords: [
    'número por extenso',
    'número por extenso online',
    'escrever número por extenso',
    'converter número para extenso',
    'valor por extenso',
    'número por extenso em português',
    'extenso de número',
    'real por extenso',
    'valor em reais por extenso',
    'escrever valor por extenso cheque',
    'número por extenso com centavos',
    'reais por extenso',
  ],
  alternates: {
    canonical: 'https://geradorfacil.com/ferramentas/numero-extenso',
  },
  openGraph: {
    ...OG_DEFAULTS,
    title: 'Número por Extenso: Valor em Reais para Cheque e Contrato',
    description: 'Escreva números e valores em reais por extenso na hora, com centavos. Ideal para cheques, contratos e recibos. Grátis e sem cadastro.',
    url: 'https://geradorfacil.com/ferramentas/numero-extenso',
  },
  twitter: twitterCard(
    'Número por Extenso: Valor em Reais para Cheque e Contrato',
    'Escreva números e valores em reais por extenso na hora, com centavos. Ideal para cheques, contratos e recibos. Grátis e sem cadastro.'
  ),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Gerador de Declaração de Residência Online Grátis em PDF',
  description:
    'Gere uma declaração de residência grátis em PDF para INSS, SUS, escola e outros órgãos. Modelo pronto, preencha e baixe em segundos.',
  keywords: [
    'declaração de residência',
    'modelo declaração de residência',
    'declaração de residência pdf',
    'declaração de residência inss',
    'comprovante de residência',
  ],
  alternates: { canonical: 'https://docsmei.com/declaracao-residencia' },
  openGraph: {
    title: 'Gerador de Declaração de Residência Online Grátis em PDF',
    description: 'Crie uma declaração de residência em PDF, pronta para imprimir e assinar.',
    url: 'https://docsmei.com/declaracao-residencia',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

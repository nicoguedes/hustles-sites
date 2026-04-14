import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contrato de Locação Residencial em PDF Grátis - Lei 8.245/91',
  description:
    'Modelo de contrato de aluguel residencial baseado na Lei do Inquilinato. Preencha online, baixe em PDF e assine. Cláusulas padrão, garantia e reajuste.',
  keywords: [
    'contrato de locação residencial',
    'contrato de aluguel',
    'lei do inquilinato',
    'modelo contrato aluguel',
    'contrato locação pdf',
    'aluguel residencial',
    'lei 8245',
  ],
  alternates: { canonical: 'https://docsmei.com/contrato-locacao-residencial' },
  openGraph: {
    title: 'Contrato de Locação Residencial em PDF Grátis',
    description: 'Modelo completo baseado na Lei do Inquilinato (Lei 8.245/91).',
    url: 'https://docsmei.com/contrato-locacao-residencial',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

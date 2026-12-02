import type { Metadata } from 'next';
import { pageMetadata } from '../components/seo';

export const metadata: Metadata = pageMetadata({
  path: '/contrato-locacao-residencial',
  title: 'Contrato de Locação Residencial em PDF Grátis - Lei 8.245/91',
  ogTitle: 'Contrato de Locação Residencial em PDF Grátis',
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
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

import type { Metadata } from 'next';
import { pageMetadata } from '../components/seo';

export const metadata: Metadata = pageMetadata({
  path: '/declaracao-residencia',
  title: 'Gerador de Declaração de Residência Online Grátis em PDF',
  ogTitle: 'Gerador de Declaração de Residência Online Grátis em PDF',
  description:
    'Gere uma declaração de residência grátis em PDF para INSS, SUS, escola e outros órgãos. Modelo pronto, preencha e baixe em segundos.',
  keywords: [
    'declaração de residência',
    'modelo declaração de residência',
    'declaração de residência pdf',
    'declaração de residência inss',
    'comprovante de residência',
  ],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

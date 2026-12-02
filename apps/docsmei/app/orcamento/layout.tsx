import type { Metadata } from 'next';
import { pageMetadata } from '../components/seo';

export const metadata: Metadata = pageMetadata({
  path: '/orcamento',
  title: 'Gerador de Orçamento Online Grátis em PDF para MEI e Autônomos',
  ogTitle: 'Gerador de Orçamento Online Grátis em PDF',
  description:
    'Crie orçamentos e propostas comerciais profissionais em PDF. Adicione itens, valores, condições de pagamento e envie ao cliente em segundos. Grátis.',
  keywords: [
    'gerador de orçamento',
    'modelo de orçamento',
    'orçamento pdf',
    'proposta comercial',
    'orçamento para mei',
    'orçamento para autônomo',
    'modelo de proposta',
  ],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

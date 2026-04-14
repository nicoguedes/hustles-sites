import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Gerador de Orçamento Online Grátis em PDF para MEI e Autônomos',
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
  alternates: { canonical: 'https://docsmei.com/orcamento' },
  openGraph: {
    title: 'Gerador de Orçamento Online Grátis em PDF',
    description: 'Crie orçamentos profissionais em PDF para clientes em poucos minutos.',
    url: 'https://docsmei.com/orcamento',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

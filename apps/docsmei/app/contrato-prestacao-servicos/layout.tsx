import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contrato de Prestação de Serviços Online Grátis em PDF',
  description:
    'Modelo de contrato de prestação de serviços com cláusulas padrão para PJ e PF. Preencha o formulário, baixe em PDF e formalize o seu trabalho.',
  keywords: [
    'contrato de prestação de serviços',
    'modelo de contrato',
    'contrato pj',
    'contrato autônomo',
    'contrato pdf',
    'contrato freelancer',
    'contrato prestação serviço',
  ],
  alternates: { canonical: 'https://docsmei.com/contrato-prestacao-servicos' },
  openGraph: {
    title: 'Contrato de Prestação de Serviços Online Grátis em PDF',
    description: 'Modelo completo de contrato com cláusulas essenciais para autônomos e MEI.',
    url: 'https://docsmei.com/contrato-prestacao-servicos',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

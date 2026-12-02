import type { Metadata } from 'next';
import { pageMetadata } from '../components/seo';

export const metadata: Metadata = pageMetadata({
  path: '/contrato-prestacao-servicos',
  title: 'Contrato de Prestação de Serviços Online Grátis em PDF',
  ogTitle: 'Contrato de Prestação de Serviços Online Grátis em PDF',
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
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

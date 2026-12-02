import type { Metadata } from 'next';
import { pageMetadata } from '../components/seo';

export const metadata: Metadata = pageMetadata({
  path: '/procuracao-simples',
  title: 'Gerador de Procuração Simples Online Grátis em PDF',
  ogTitle: 'Gerador de Procuração Simples Online Grátis em PDF',
  description:
    'Crie uma procuração particular grátis em PDF para representação em atos administrativos, retirada de documentos e outras finalidades comuns.',
  keywords: [
    'procuração simples',
    'modelo de procuração',
    'procuração particular',
    'procuração pdf',
    'gerador de procuração',
    'procuração para retirar documentos',
  ],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

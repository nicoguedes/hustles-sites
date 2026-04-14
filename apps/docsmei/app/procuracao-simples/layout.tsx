import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Gerador de Procuração Simples Online Grátis em PDF',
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
  alternates: { canonical: 'https://docsmei.com/procuracao-simples' },
  openGraph: {
    title: 'Gerador de Procuração Simples Online Grátis em PDF',
    description: 'Modelo de procuração particular pronto para preencher, baixar e levar ao cartório.',
    url: 'https://docsmei.com/procuracao-simples',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

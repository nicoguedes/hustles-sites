import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contador de Caracteres Online Grátis - Palavras e Linhas | GeradorFacil',
  description:
    'Conte caracteres, palavras, frases e parágrafos em tempo real com limites para Twitter e Instagram. Sem cadastro, processamento 100% local.',
  keywords: [
    'contador de caracteres',
    'contar palavras online',
    'contar caracteres',
    'contador de palavras',
    'limite twitter',
    'limite instagram',
    'contar letras',
  ],
  alternates: {
    canonical: 'https://geradorfacil.com/ferramentas/contador-caracteres',
  },
  openGraph: {
    title: 'Contador de Caracteres Online Grátis - Palavras e Linhas',
    description: 'Conte caracteres, palavras e parágrafos em tempo real. Gratuito, sem cadastro, 100% local.',
    url: 'https://geradorfacil.com/ferramentas/contador-caracteres',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

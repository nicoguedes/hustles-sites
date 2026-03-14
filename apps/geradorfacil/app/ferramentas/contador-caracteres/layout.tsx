import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contador de Caracteres e Palavras Online',
  description:
    'Conte caracteres, palavras, frases e paragrafos online gratuitamente. Inclui limites para Twitter, Instagram e outras redes sociais.',
  keywords: [
    'contador de caracteres',
    'contar palavras online',
    'contar caracteres',
    'contador de palavras',
    'limite twitter',
    'limite instagram',
    'contar letras',
  ],
  openGraph: {
    title: 'Contador de Caracteres e Palavras Online',
    description: 'Conte caracteres, palavras, frases e paragrafos online.',
    url: 'https://geradorfacil.com/ferramentas/contador-caracteres',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Inverter Texto Online - Espelhar Palavras e Frases',
  description:
    'Inverta textos online gratuitamente. Inverta caracteres, palavras ou linhas. Ideal para brincadeiras, criptografia simples e desafios.',
  keywords: [
    'inverter texto',
    'texto invertido',
    'espelhar texto',
    'texto ao contrário',
    'inverter palavras',
    'inverter frases',
    'texto reverso',
  ],
  openGraph: {
    title: 'Inverter Texto Online - Espelhar Palavras e Frases',
    description: 'Inverta textos, palavras e linhas online gratuitamente.',
    url: 'https://geradorfacil.com/ferramentas/inverter-texto',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

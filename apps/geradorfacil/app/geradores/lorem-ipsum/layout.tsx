import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Gerador de Lorem Ipsum Online Grátis',
  description:
    'Gere texto Lorem Ipsum para seus projetos de design e desenvolvimento. Escolha entre parágrafos, frases ou palavras.',
  keywords: [
    'gerador de lorem ipsum',
    'texto placeholder',
    'lorem ipsum generator',
    'texto de exemplo',
    'gerar lorem ipsum',
    'texto provisório',
  ],
  openGraph: {
    title: 'Gerador de Lorem Ipsum Online Grátis',
    description: 'Gere texto placeholder para seus projetos.',
    url: 'https://geradorfacil.com/geradores/lorem-ipsum',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

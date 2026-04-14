import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Gerador de Texto Lorem Ipsum Online Grátis - Placeholder | GeradorFacil',
  description:
    'Gere texto placeholder Lorem Ipsum por palavras, frases ou parágrafos. Ideal para protótipos e mockups, sem cadastro, 100% local no navegador.',
  keywords: [
    'gerador de lorem ipsum',
    'texto placeholder',
    'lorem ipsum generator',
    'texto de exemplo',
    'gerar lorem ipsum',
    'texto provisório',
    'gerador de texto',
    'mockup texto',
  ],
  alternates: {
    canonical: 'https://geradorfacil.com/geradores/lorem-ipsum',
  },
  openGraph: {
    title: 'Gerador de Texto Lorem Ipsum Online Grátis - Placeholder',
    description: 'Gere texto Lorem Ipsum por palavras, frases ou parágrafos. Gratuito, sem cadastro, 100% local.',
    url: 'https://geradorfacil.com/geradores/lorem-ipsum',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

import type { Metadata } from 'next';
import { OG_DEFAULTS, twitterCard } from '../../lib/seo';

export const metadata: Metadata = {
  title: 'Matrícula da Certidão CNJ - 32 Dígitos Explicados | GeradorFacil',
  description:
    'Entenda o que cada um dos 32 dígitos da matrícula CNJ de certidões significa: serventia, acervo, código 55, ano, tipo do livro, livro, folha, termo e dígitos verificadores.',
  keywords: [
    'matrícula de certidão',
    'matrícula cnj 32 dígitos',
    'provimento 3/2009',
    'código de acervo certidão',
    'certidão de nascimento matrícula',
    'estrutura matrícula certidão',
  ],
  alternates: {
    canonical: 'https://geradorfacil.com/guia/matricula-de-certidao-explicada',
  },
  openGraph: {
    ...OG_DEFAULTS,
    title: 'Matrícula da Certidão CNJ - 32 Dígitos Explicados',
    description:
      'Entenda os 32 dígitos da matrícula CNJ: serventia, acervo, ano, tipo do livro, livro, folha, termo e checksum.',
    url: 'https://geradorfacil.com/guia/matricula-de-certidao-explicada',
    type: 'article',
  },
  twitter: twitterCard(
    'Matrícula da Certidão CNJ - 32 Dígitos Explicados',
    'Entenda os 32 dígitos da matrícula CNJ: serventia, acervo, ano, tipo do livro, livro, folha, termo e checksum.'
  ),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

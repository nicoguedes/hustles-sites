import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Matrícula da Certidão CNJ - 32 Dígitos Explicados | GeradorFacil',
  description:
    'Entenda o que cada um dos 32 dígitos da matrícula CNJ de certidões significa: serventia, acervo (01, 02, 03), ano, via, sequencial e dígitos verificadores.',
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
    title: 'Matrícula da Certidão CNJ - 32 Dígitos Explicados',
    description:
      'Entenda os 32 dígitos da matrícula CNJ: serventia, acervo, ano, via, sequencial e checksum.',
    url: 'https://geradorfacil.com/guia/matricula-de-certidao-explicada',
    type: 'article',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

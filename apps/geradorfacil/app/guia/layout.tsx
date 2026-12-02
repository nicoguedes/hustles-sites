import type { Metadata } from 'next';
import { OG_DEFAULTS, twitterCard } from '../lib/seo';

export const metadata: Metadata = {
  title: 'Guias e Tutoriais GeradorFacil - Documentos, Cálculos e Algoritmos',
  description:
    'Guias completos sobre CPF, certidões CNJ, RENAVAM, juros compostos e IMC. Aprenda como funcionam os documentos brasileiros e os principais cálculos.',
  keywords: [
    'guia cpf',
    'guia certidão',
    'guia renavam',
    'guia juros compostos',
    'guia imc',
    'algoritmo módulo 11',
    'tutorial documentos brasileiros',
  ],
  alternates: {
    canonical: 'https://geradorfacil.com/guia',
  },
  openGraph: {
    ...OG_DEFAULTS,
    title: 'Guias e Tutoriais GeradorFacil',
    description:
      'Guias sobre CPF, certidões CNJ, RENAVAM, juros compostos e IMC. Tudo explicado em português.',
    url: 'https://geradorfacil.com/guia',
  },
  twitter: twitterCard(
    'Guias e Tutoriais GeradorFacil',
    'Guias sobre CPF, certidões CNJ, RENAVAM, juros compostos e IMC. Tudo explicado em português.'
  ),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

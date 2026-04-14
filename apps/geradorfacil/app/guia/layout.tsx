import type { Metadata } from 'next';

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
    title: 'Guias e Tutoriais GeradorFacil',
    description:
      'Guias sobre CPF, certidões CNJ, RENAVAM, juros compostos e IMC. Tudo explicado em português.',
    url: 'https://geradorfacil.com/guia',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

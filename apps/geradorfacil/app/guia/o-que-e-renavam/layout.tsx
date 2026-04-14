import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'O que é RENAVAM? Formato, IPVA e Diferença para o Chassi | GeradorFacil',
  description:
    'Entenda o RENAVAM: 11 dígitos do Registro Nacional de Veículos, quando é usado (IPVA, transferência, licenciamento) e como difere do chassi do veículo.',
  keywords: [
    'o que é renavam',
    'renavam 11 dígitos',
    'registro nacional de veículos',
    'consultar renavam',
    'renavam vs chassi',
    'ipva renavam',
  ],
  alternates: {
    canonical: 'https://geradorfacil.com/guia/o-que-e-renavam',
  },
  openGraph: {
    title: 'O que é RENAVAM? Formato, IPVA e Diferença para o Chassi',
    description:
      'Entenda o RENAVAM: 11 dígitos, IPVA, transferência, licenciamento e a diferença para o chassi.',
    url: 'https://geradorfacil.com/guia/o-que-e-renavam',
    type: 'article',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

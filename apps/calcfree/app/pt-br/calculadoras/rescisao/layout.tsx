import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Calculadora de Rescisão Trabalhista 2025 — Calcule seus Direitos',
  description:
    'Calcule o valor da sua rescisão trabalhista. Saldo de salário, férias, 13º, aviso prévio e multa do FGTS. Resultado detalhado e gratuito.',
  keywords: [
    'calculadora rescisão',
    'rescisão trabalhista',
    'cálculo rescisão',
    'direitos trabalhistas',
    'demissão sem justa causa',
  ],
  openGraph: {
    title: 'Calculadora de Rescisão Trabalhista 2025 — CalcFree',
    description:
      'Calcule o valor da sua rescisão trabalhista. Saldo de salário, férias, 13º, aviso prévio e multa do FGTS. Resultado detalhado e gratuito.',
    url: 'https://calcfree.org/pt-br/calculadoras/rescisao',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

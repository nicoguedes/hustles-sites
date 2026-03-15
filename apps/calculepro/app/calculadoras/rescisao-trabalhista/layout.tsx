import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Calculadora de Rescisão Trabalhista 2025 — Simule Grátis',
  description:
    'Calcule sua rescisão trabalhista: saldo de salário, férias proporcionais + 1/3, 13º proporcional, aviso prévio, multa 40% do FGTS. Atualizado para 2025.',
  keywords: [
    'calculadora rescisão trabalhista',
    'calcular rescisão',
    'rescisão clt',
    'saldo de salário',
    'férias proporcionais',
    '13 proporcional',
    'multa fgts',
    'aviso prévio',
    'rescisão sem justa causa',
    'pedido de demissão',
  ],
  openGraph: {
    type: 'website',
    title: 'Calculadora de Rescisão Trabalhista 2025',
    description: 'Calcule todos os valores da rescisão trabalhista. Gratuito e atualizado.',
    url: 'https://calculepro.com.br/calculadoras/rescisao-trabalhista',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

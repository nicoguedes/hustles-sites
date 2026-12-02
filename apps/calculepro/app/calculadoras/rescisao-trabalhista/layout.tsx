import type { Metadata } from 'next';
import { pageMetadata } from '@/app/lib/seo';

export const metadata: Metadata = pageMetadata({
  path: '/calculadoras/rescisao-trabalhista',
  title: 'Calculadora de Rescisão Trabalhista 2026 — Simule Grátis',
  description:
    'Calcule a rescisão trabalhista 2026 por datas: saldo de salário, 13º e férias proporcionais + 1/3, aviso prévio proporcional, FGTS e multa de 40%.',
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
  ogTitle: 'Calculadora de Rescisão Trabalhista 2026',
  ogDescription: 'Calcule todos os valores da rescisão trabalhista. Gratuito e atualizado.',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

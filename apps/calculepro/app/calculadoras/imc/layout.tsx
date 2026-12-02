import type { Metadata } from 'next';
import { pageMetadata } from '@/app/lib/seo';

export const metadata: Metadata = pageMetadata({
  path: '/calculadoras/imc',
  title: 'Calculadora de IMC — Índice de Massa Corporal (OMS)',
  description:
    'Calcule seu IMC (Índice de Massa Corporal) e descubra sua classificação segundo a OMS. Veja a faixa de peso ideal para sua altura.',
  keywords: [
    'calculadora imc',
    'calcular imc',
    'índice de massa corporal',
    'imc online',
    'peso ideal',
    'classificação imc',
    'imc oms',
    'tabela imc',
    'imc adulto',
  ],
  ogDescription: 'Calcule seu IMC e descubra sua classificação. Gratuito.',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

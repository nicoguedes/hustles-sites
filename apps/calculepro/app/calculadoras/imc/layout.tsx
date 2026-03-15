import type { Metadata } from 'next';

export const metadata: Metadata = {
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
  openGraph: {
    type: 'website',
    title: 'Calculadora de IMC — Índice de Massa Corporal (OMS)',
    description: 'Calcule seu IMC e descubra sua classificação. Gratuito.',
    url: 'https://calculepro.com.br/calculadoras/imc',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

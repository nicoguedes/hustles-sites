import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Calculadora de Horas Extras 2025 — 50%, 100% e Noturno',
  description:
    'Calcule o valor de horas extras (50% e 100%), adicional noturno (20%) e reflexos no DSR. Baseado na CLT, atualizado para 2025.',
  keywords: [
    'calculadora horas extras',
    'calcular hora extra',
    'hora extra 50',
    'hora extra 100',
    'adicional noturno',
    'hora extra clt',
    'valor hora extra',
    'dsr hora extra',
    'hora extra feriado',
  ],
  openGraph: {
    type: 'website',
    title: 'Calculadora de Horas Extras 2025 — 50%, 100% e Noturno',
    description: 'Calcule o valor de horas extras e adicional noturno. Gratuito.',
    url: 'https://calculepro.com.br/calculadoras/horas-extras',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

import type { Metadata } from 'next';
import { pageMetadata } from '@/app/lib/seo';

export const metadata: Metadata = pageMetadata({
  path: '/calculadoras/horas-extras',
  title: 'Calculadora de Horas Extras 2026 — 50%, 100% e Noturno',
  description:
    'Calcule o valor de horas extras (50% e 100%), adicional noturno (20%) e o reflexo no DSR conforme a CLT. Simulação grátis e atualizada para 2026.',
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
  ogTitle: 'Calculadora de Horas Extras 2026 — 50%, 100% e Noturno',
  ogDescription: 'Calcule o valor de horas extras e adicional noturno. Gratuito.',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

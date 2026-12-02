import type { Metadata } from 'next';
import { pageMetadata } from '@/app/lib/seo';

export const metadata: Metadata = pageMetadata({
  path: '/calculadoras/vale-a-pena-corrida',
  title: 'Vale a Pena essa Corrida? — Calculadora para Motorista de App',
  description:
    'Descubra se vale a pena aceitar uma corrida no Uber, 99 ou iFood. Calcule o lucro real considerando combustível, desgaste do carro e tempo gasto.',
  keywords: [
    'vale a pena corrida uber',
    'aceitar corrida uber',
    'corrida vale a pena',
    'calculadora corrida motorista app',
    'lucro por corrida uber',
    'quando recusar corrida uber',
    'corrida curta uber vale a pena',
    'ganho por corrida 99',
    'motorista app corrida',
    'filtrar corrida uber',
  ],
  ogDescription: 'Descubra se vale a pena aceitar uma corrida. Calcule o lucro real por corrida.',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

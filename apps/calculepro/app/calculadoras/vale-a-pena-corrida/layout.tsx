import type { Metadata } from 'next';

export const metadata: Metadata = {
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
  openGraph: {
    type: 'website',
    title: 'Vale a Pena essa Corrida? — Calculadora para Motorista de App',
    description: 'Descubra se vale a pena aceitar uma corrida. Calcule o lucro real por corrida.',
    url: 'https://calculepro.com.br/calculadoras/vale-a-pena-corrida',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

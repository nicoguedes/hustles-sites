import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Vale a Pena essa Corrida? — Calculadora Motorista de App',
  description:
    'Descubra se vale a pena aceitar uma corrida no Uber, 99 ou iFood. Tire um print da tela do app e saiba na hora se dá lucro ou prejuízo. Gratuito.',
  keywords: [
    'vale a pena a corrida',
    'vale a corrida',
    'aceitar corrida uber',
    'corrida vale a pena',
    'calculadora corrida motorista app',
    'lucro por corrida uber',
    'quando recusar corrida uber',
    'corrida curta uber vale a pena',
    'ganho por corrida 99',
    'motorista app corrida',
    'filtrar corrida uber',
    'vale a pena corrida uber',
    'calculadora uber motorista',
    'quanto ganha por corrida',
  ],
  openGraph: {
    title: 'Vale a Pena essa Corrida? — CustoKm',
    description: 'Tire um print e descubra se a corrida vale a pena. Lucro real por corrida.',
    url: 'https://custokm.com.br/calculadoras/vale-a-pena-corrida',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

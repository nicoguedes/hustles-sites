import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Vale a Pena Essa Corrida? Calculadora de Lucro por Corrida Uber e 99',
  description:
    'Vale a pena aceitar essa corrida? Envie o print do Uber ou 99 e veja em segundos o lucro real, o valor por km e o ganho por hora, já descontando combustível e custos do carro.',
  keywords: [
    'calcular corrida uber',
    'calculadora corrida uber e 99',
    'simulador de corrida uber',
    'aplicativo para calcular corrida uber',
    'calculadora uber e 99',
    'vale a pena corrida uber',
    'aceitar corrida uber',
    'lucro por corrida uber',
    'calculadora motorista app',
    'simulador uber motorista',
    'corrida vale a pena',
    'quando recusar corrida uber',
    'ganho por corrida 99',
    'quanto ganha por corrida',
  ],
  alternates: { canonical: '/calculadoras/vale-a-pena-corrida' },
  openGraph: {
    title: 'Calcular Corrida Uber e 99 — Simulador de Lucro Real',
    description: 'Tire um print e calcule a corrida Uber em segundos. Simulador grátis com lucro real, custo por km e ganho por hora.',
    url: 'https://custokm.com.br/calculadoras/vale-a-pena-corrida',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

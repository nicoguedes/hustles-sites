import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Calculadora de Porcentagem Online — Grátis e Fácil',
  description:
    'Calcule porcentagem facilmente: quanto é X% de Y, aumento e desconto percentual, diferença entre valores e regra de três. Resultado instantâneo.',
  keywords: [
    'calculadora de porcentagem',
    'calcular porcentagem',
    'quanto é x por cento de',
    'porcentagem online',
    'calcular desconto',
    'calcular aumento',
    'regra de três',
    'diferença percentual',
    'porcentagem de um valor',
  ],
  openGraph: {
    type: 'website',
    title: 'Calculadora de Porcentagem Online — Grátis e Fácil',
    description: 'Calcule porcentagem: X% de Y, aumento, desconto e mais. Gratuito.',
    url: 'https://calculepro.com.br/calculadoras/porcentagem',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

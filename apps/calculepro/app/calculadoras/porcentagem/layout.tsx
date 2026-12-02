import type { Metadata } from 'next';
import { pageMetadata } from '@/app/lib/seo';

export const metadata: Metadata = pageMetadata({
  path: '/calculadoras/porcentagem',
  title: 'Calculadora de Porcentagem Online: Quanto é X% de Y?',
  description:
    'Calcule porcentagem em segundos: quanto é X% de um valor, X é quantos % de Y, aumento, desconto e variação percentual. Fórmulas e exemplos. Grátis.',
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
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

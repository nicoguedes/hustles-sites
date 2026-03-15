import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Gerador de Números Aleatórios Online',
  description:
    'Gere números aleatórios online gratuitamente. Defina intervalo mínimo e máximo, quantidade, ordene e controle duplicatas.',
  keywords: [
    'gerador de números aleatórios',
    'número aleatório online',
    'gerar número aleatório',
    'sortear números',
    'números randômicos',
    'gerador de números',
    'random number generator',
  ],
  openGraph: {
    title: 'Gerador de Números Aleatórios Online',
    description: 'Gere números aleatórios com intervalo, quantidade e opções personalizáveis.',
    url: 'https://geradorfacil.com/geradores/numeros',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

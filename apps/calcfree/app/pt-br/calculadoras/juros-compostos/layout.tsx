import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Calculadora de Juros Compostos — Simule seus Investimentos',
  description:
    'Simule investimentos com juros compostos. Compare com CDI e Selic. Aportes mensais, período personalizado e resultado detalhado. Grátis.',
  keywords: [
    'calculadora juros compostos',
    'simulador investimento',
    'juros compostos cdi',
    'rendimento poupança',
    'simulador cdi selic',
  ],
  openGraph: {
    title: 'Calculadora de Juros Compostos — CalcFree',
    description:
      'Simule investimentos com juros compostos. Compare com CDI e Selic. Aportes mensais, período personalizado e resultado detalhado. Grátis.',
    url: 'https://calcfree.org/pt-br/calculadoras/juros-compostos',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

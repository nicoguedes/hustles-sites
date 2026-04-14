import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Calculadora DAS-MEI 2026 Online Grátis - Valor Mensal Atualizado',
  description:
    'Calcule o DAS-MEI 2026 atualizado: R$76,90 (Comércio), R$80,90 (Serviços) ou R$81,90 (ambos). Acompanhe o limite anual de faturamento de R$81.000.',
  keywords: [
    'das mei 2026',
    'calculadora das mei',
    'valor das mei 2026',
    'das mei serviços',
    'das mei comércio',
    'limite faturamento mei 2026',
    'guia mei',
  ],
  alternates: { canonical: 'https://docsmei.com/das-mei' },
  openGraph: {
    title: 'Calculadora DAS-MEI 2026 - Valor Mensal Atualizado',
    description:
      'Calcule o valor do DAS-MEI 2026 e acompanhe o limite anual de faturamento. Atualizado para 2026.',
    url: 'https://docsmei.com/das-mei',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

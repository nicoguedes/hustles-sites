import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Calculadora de Férias 2025 — Valor Líquido com Descontos',
  description:
    'Calcule o valor das férias CLT com abono de 1/3, descontos de INSS e IRRF. Inclui opção de abono pecuniário (vender 10 dias). Atualizado para 2025.',
  keywords: [
    'calculadora de férias',
    'calcular férias',
    'férias clt',
    'abono de férias',
    'terço de férias',
    'abono pecuniário',
    'vender férias',
    'férias 2025',
    'valor líquido férias',
  ],
  openGraph: {
    type: 'website',
    title: 'Calculadora de Férias 2025 — Valor Líquido com Descontos',
    description: 'Calcule o valor líquido das suas férias CLT. Gratuito e atualizado.',
    url: 'https://calculepro.com.br/calculadoras/ferias',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

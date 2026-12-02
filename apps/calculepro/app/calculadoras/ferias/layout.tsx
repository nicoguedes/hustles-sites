import type { Metadata } from 'next';
import { pageMetadata } from '@/app/lib/seo';

export const metadata: Metadata = pageMetadata({
  path: '/calculadoras/ferias',
  title: 'Calculadora de Férias 2026 — Valor Líquido com INSS e IRRF',
  description:
    'Calcule as férias CLT 2026 com 1/3 constitucional, abono pecuniário (vender 1/3), desconto de INSS e IRRF com a isenção até R$ 5.000. Simulação grátis.',
  keywords: [
    'calculadora de férias',
    'calcular férias',
    'férias clt',
    'abono de férias',
    'terço de férias',
    'abono pecuniário',
    'vender férias',
    'férias 2026',
    'valor líquido férias',
  ],
  ogTitle: 'Calculadora de Férias 2026 — Valor Líquido com Descontos',
  ogDescription: 'Calcule o valor líquido das suas férias CLT. Gratuito e atualizado.',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

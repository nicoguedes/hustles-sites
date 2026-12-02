import type { Metadata } from 'next';
import { OG_DEFAULTS, twitterCard } from '../../lib/seo';

export const metadata: Metadata = {
  title: 'Como Calcular Juros Compostos - Fórmula M = C(1+i)^t Explicada | GeradorFacil',
  description:
    'Aprenda a fórmula dos juros compostos passo a passo, com exemplo numérico, diferença para juros simples e aplicações em CDB, poupança e financiamentos.',
  keywords: [
    'como calcular juros compostos',
    'fórmula juros compostos',
    'juros compostos vs simples',
    'm = c(1+i)^t',
    'cálculo de cdb',
    'rendimento poupança',
    'aporte mensal',
  ],
  alternates: {
    canonical: 'https://geradorfacil.com/guia/como-calcular-juros-compostos',
  },
  openGraph: {
    ...OG_DEFAULTS,
    title: 'Como Calcular Juros Compostos - Fórmula M = C(1+i)^t Explicada',
    description:
      'Fórmula passo a passo, exemplo numérico e diferença vs juros simples. Aplicações em CDB e poupança.',
    url: 'https://geradorfacil.com/guia/como-calcular-juros-compostos',
    type: 'article',
  },
  twitter: twitterCard(
    'Como Calcular Juros Compostos - Fórmula M = C(1+i)^t Explicada',
    'Fórmula passo a passo, exemplo numérico e diferença vs juros simples. Aplicações em CDB e poupança.'
  ),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

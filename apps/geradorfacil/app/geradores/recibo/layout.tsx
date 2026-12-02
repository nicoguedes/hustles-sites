import type { Metadata } from 'next';
import { OG_DEFAULTS, twitterCard } from '../../lib/seo';

export const metadata: Metadata = {
  title: 'Gerador de Recibo Online Grátis - PDF com Valor por Extenso | GeradorFacil',
  description:
    'Crie recibos profissionais com valor por extenso e baixe em PDF. Sem cadastro, processamento 100% local no navegador, 100% grátis.',
  keywords: [
    'gerador de recibo',
    'recibo online',
    'recibo em pdf',
    'modelo de recibo',
    'recibo simples',
    'recibo de pagamento',
    'recibo valor por extenso',
  ],
  alternates: {
    canonical: 'https://geradorfacil.com/geradores/recibo',
  },
  openGraph: {
    ...OG_DEFAULTS,
    title: 'Gerador de Recibo Online Grátis - PDF com Valor por Extenso',
    description: 'Crie recibos com valor por extenso e baixe em PDF. Gratuito, sem cadastro, 100% local.',
    url: 'https://geradorfacil.com/geradores/recibo',
  },
  twitter: twitterCard(
    'Gerador de Recibo Online Grátis - PDF com Valor por Extenso',
    'Crie recibos com valor por extenso e baixe em PDF. Gratuito, sem cadastro, 100% local.'
  ),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

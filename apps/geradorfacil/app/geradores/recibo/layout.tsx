import type { Metadata } from 'next';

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
    title: 'Gerador de Recibo Online Grátis - PDF com Valor por Extenso',
    description: 'Crie recibos com valor por extenso e baixe em PDF. Gratuito, sem cadastro, 100% local.',
    url: 'https://geradorfacil.com/geradores/recibo',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

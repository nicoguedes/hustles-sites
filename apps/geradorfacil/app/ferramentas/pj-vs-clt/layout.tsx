import type { Metadata } from 'next';
import { OG_DEFAULTS, twitterCard } from '../../lib/seo';

export const metadata: Metadata = {
  title: 'Calculadora PJ vs CLT Online Grátis - Compare Salário Líquido | GeradorFacil',
  description:
    'Compare salário líquido PJ e CLT com INSS, FGTS, IRRF, férias e 13º. Atualizado para a tabela vigente, sem cadastro, 100% local no navegador.',
  keywords: [
    'calculadora pj vs clt',
    'pj ou clt',
    'salário pj',
    'salário clt',
    'comparar pj clt',
    'vale a pena ser pj',
    'simples nacional',
    'clt ou pj qual compensa',
  ],
  alternates: {
    canonical: 'https://geradorfacil.com/ferramentas/pj-vs-clt',
  },
  openGraph: {
    ...OG_DEFAULTS,
    title: 'Calculadora PJ vs CLT Online Grátis - Compare Salário Líquido',
    description:
      'Compare PJ e CLT com INSS, FGTS, IRRF, férias e 13º. Gratuito, sem cadastro, 100% local.',
    url: 'https://geradorfacil.com/ferramentas/pj-vs-clt',
  },
  twitter: twitterCard(
    'Calculadora PJ vs CLT Online Grátis - Compare Salário Líquido',
    'Compare PJ e CLT com INSS, FGTS, IRRF, férias e 13º. Gratuito, sem cadastro, 100% local.'
  ),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

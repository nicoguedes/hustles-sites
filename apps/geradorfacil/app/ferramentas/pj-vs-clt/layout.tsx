import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Calculadora PJ vs CLT 2025 — Compare Salários',
  description:
    'Compare o salário líquido entre PJ e CLT. Calcule impostos, INSS, FGTS, férias, 13º e descubra qual compensa mais. Atualizado para 2025.',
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
  openGraph: {
    title: 'Calculadora PJ vs CLT 2025 — Compare Salários',
    description:
      'Compare o salário líquido entre PJ e CLT. Impostos, INSS, FGTS, férias, 13º. Gratuito.',
    url: 'https://geradorfacil.com/ferramentas/pj-vs-clt',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

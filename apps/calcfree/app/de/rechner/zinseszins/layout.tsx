import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Zinseszinsrechner — Kostenloser Zinsrechner',
  description:
    'Berechnen Sie Zinseszinsen auf Ihre Ersparnisse und Investitionen. Sehen Sie, wie Ihr Geld mit monatlichen Einzahlungen über die Zeit wächst.',
  keywords: [
    'Zinseszinsrechner',
    'Zinsrechner',
    'Investitionsrechner',
    'Sparrechner',
    'Zinseszins berechnen',
  ],
  openGraph: {
    title: 'Zinseszinsrechner — CalcFree Deutschland',
    description:
      'Berechnen Sie Zinseszinsen auf Ihre Ersparnisse und Investitionen. Kostenlos, schnell, ohne Anmeldung.',
    url: 'https://calcfree.org/de/rechner/zinseszins',
  },
  alternates: {
    canonical: 'https://calcfree.org/de/rechner/zinseszins',
    languages: {
      en: 'https://calcfree.org/calculators/compound-interest',
      'pt-BR': 'https://calcfree.org/pt-br/calculadoras/juros-compostos',
      de: 'https://calcfree.org/de/rechner/zinseszins',
    },
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

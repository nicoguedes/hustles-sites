import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Calculatrice hypothécaire — Simulateur de prêt immobilier',
  description:
    'Simulez votre prêt immobilier : mensualité, coût total, intérêts et tableau d\'amortissement. Gratuit et sans inscription.',
  keywords: [
    'calculatrice hypothécaire',
    'simulateur de prêt immobilier',
    'calcul mensualité immobilier',
    'tableau amortissement immobilier',
    'simulateur hypothèque',
  ],
  openGraph: {
    title: 'Calculatrice hypothécaire — CalcFree',
    description:
      'Simulez votre prêt immobilier : mensualité, coût total, intérêts et tableau d\'amortissement. Gratuit.',
    url: 'https://calcfree.org/fr/calculatrices/hypotheque',
  },
  alternates: {
    canonical: 'https://calcfree.org/fr/calculatrices/hypotheque',
    languages: {
      en: 'https://calcfree.org',
      'pt-BR': 'https://calcfree.org/pt-br',
      fr: 'https://calcfree.org/fr/calculatrices/hypotheque',
    },
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Calculatrice de prêt — Simulateur de crédit gratuit',
  description:
    'Calculez vos mensualités de prêt, le coût total et les intérêts. Tableau d\'amortissement détaillé. Gratuit et sans inscription.',
  keywords: [
    'calculatrice de prêt',
    'simulateur de crédit',
    'calcul mensualité',
    'tableau amortissement',
    'simulateur prêt personnel',
  ],
  openGraph: {
    title: 'Calculatrice de prêt — CalcFree',
    description:
      'Calculez vos mensualités de prêt, le coût total et les intérêts. Tableau d\'amortissement détaillé. Gratuit.',
    url: 'https://calcfree.org/fr/calculatrices/pret',
  },
  alternates: {
    canonical: 'https://calcfree.org/fr/calculatrices/pret',
    languages: {
      en: 'https://calcfree.org',
      'pt-BR': 'https://calcfree.org/pt-br',
      fr: 'https://calcfree.org/fr/calculatrices/pret',
    },
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

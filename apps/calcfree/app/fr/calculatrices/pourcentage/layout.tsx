import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Calculatrice de pourcentage — Calcul rapide et gratuit',
  description:
    'Calculez des pourcentages facilement : pourcentage d\'un nombre, proportion, variation en pourcentage. Gratuit et sans inscription.',
  keywords: [
    'calculatrice de pourcentage',
    'calcul pourcentage',
    'pourcentage en ligne',
    'variation pourcentage',
    'calculer un pourcentage',
  ],
  openGraph: {
    title: 'Calculatrice de pourcentage — CalcFree',
    description:
      'Calculez des pourcentages facilement : pourcentage d\'un nombre, proportion, variation en pourcentage. Gratuit.',
    url: 'https://calcfree.org/fr/calculatrices/pourcentage',
  },
  alternates: {
    canonical: 'https://calcfree.org/fr/calculatrices/pourcentage',
    languages: {
      en: 'https://calcfree.org',
      'pt-BR': 'https://calcfree.org/pt-br',
      fr: 'https://calcfree.org/fr/calculatrices/pourcentage',
    },
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

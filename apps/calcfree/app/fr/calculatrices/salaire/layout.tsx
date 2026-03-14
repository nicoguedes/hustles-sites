import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Calculatrice de salaire — Convertisseur horaire, mensuel, annuel',
  description:
    'Convertissez votre salaire entre horaire, journalier, hebdomadaire, bimensuel, mensuel et annuel. Gratuit et sans inscription.',
  keywords: [
    'calculatrice de salaire',
    'convertisseur de salaire',
    'salaire horaire en annuel',
    'salaire mensuel en horaire',
    'conversion salaire',
  ],
  openGraph: {
    title: 'Calculatrice de salaire — CalcFree',
    description:
      'Convertissez votre salaire entre horaire, journalier, hebdomadaire, bimensuel, mensuel et annuel. Gratuit.',
    url: 'https://calcfree.org/fr/calculatrices/salaire',
  },
  alternates: {
    canonical: 'https://calcfree.org/fr/calculatrices/salaire',
    languages: {
      en: 'https://calcfree.org',
      'pt-BR': 'https://calcfree.org/pt-br',
      fr: 'https://calcfree.org/fr/calculatrices/salaire',
    },
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

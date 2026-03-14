import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Calculateur IMC — Indice de masse corporelle',
  description:
    'Calculez votre indice de masse corporelle (IMC) gratuitement. Découvrez votre catégorie : insuffisance pondérale, normal, surpoids ou obésité.',
  keywords: [
    'calculateur IMC',
    'indice de masse corporelle',
    'calcul IMC',
    'IMC en ligne',
    'calculer son IMC',
  ],
  openGraph: {
    title: 'Calculateur IMC — CalcFree',
    description:
      'Calculez votre indice de masse corporelle (IMC) gratuitement. Découvrez votre catégorie de poids.',
    url: 'https://calcfree.org/fr/calculatrices/imc',
  },
  alternates: {
    canonical: 'https://calcfree.org/fr/calculatrices/imc',
    languages: {
      en: 'https://calcfree.org',
      'pt-BR': 'https://calcfree.org/pt-br',
      fr: 'https://calcfree.org/fr/calculatrices/imc',
    },
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

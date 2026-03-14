import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Calculatrice d\'intérêt composé — Simulez vos investissements',
  description:
    'Simulez vos investissements avec les intérêts composés. Versements mensuels, taux personnalisé et résultat détaillé. Gratuit et sans inscription.',
  keywords: [
    'calculatrice intérêt composé',
    'simulateur d\'investissement',
    'intérêts composés calcul',
    'rendement placement',
    'calculer intérêts composés',
  ],
  openGraph: {
    title: 'Calculatrice d\'intérêt composé — CalcFree',
    description:
      'Simulez vos investissements avec les intérêts composés. Versements mensuels, taux personnalisé et résultat détaillé. Gratuit.',
    url: 'https://calcfree.org/fr/calculatrices/interet-compose',
  },
  alternates: {
    canonical: 'https://calcfree.org/fr/calculatrices/interet-compose',
    languages: {
      en: 'https://calcfree.org',
      'pt-BR': 'https://calcfree.org/pt-br',
      fr: 'https://calcfree.org/fr/calculatrices/interet-compose',
    },
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

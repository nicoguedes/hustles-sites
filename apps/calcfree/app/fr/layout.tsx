import type { Metadata } from 'next';
import { FrHeader } from './components/FrHeader';
import { FrFooter } from './components/FrFooter';

export const metadata: Metadata = {
  title: {
    default: 'CalcFree — Calculatrices en Ligne Gratuites',
    template: '%s | CalcFree France',
  },
  description:
    'Calculatrices en ligne gratuites pour les finances, les prêts, les pourcentages et bien plus. Rapide, précis, sans inscription.',
  keywords:
    'calculatrice en ligne, calculatrice gratuite, calculatrice intérêt composé, simulateur de prêt, calculatrice pourcentage, calculatrice IMC',
  openGraph: {
    title: 'CalcFree — Calculatrices en Ligne Gratuites',
    description:
      'Calculatrices en ligne gratuites pour les finances, les prêts, les pourcentages et bien plus.',
    url: 'https://calcfree.org/fr',
    siteName: 'CalcFree France',
    locale: 'fr_FR',
    type: 'website',
  },
  alternates: {
    canonical: 'https://calcfree.org/fr',
    languages: {
      en: 'https://calcfree.org',
      'pt-BR': 'https://calcfree.org/pt-br',
      es: 'https://calcfree.org/es',
      de: 'https://calcfree.org/de',
      fr: 'https://calcfree.org/fr',
    },
  },
};

export default function FrLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div lang="fr">
      <FrHeader />
      <main className="flex-1">{children}</main>
      <FrFooter />
    </div>
  );
}

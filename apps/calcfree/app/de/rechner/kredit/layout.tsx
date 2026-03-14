import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Kreditrechner — Kostenloser Darlehensrechner',
  description:
    'Berechnen Sie monatliche Kreditraten, Gesamtzinsen und sehen Sie den vollständigen Tilgungsplan. Kostenloser Kreditrechner.',
  keywords: [
    'Kreditrechner',
    'Darlehensrechner',
    'Tilgungsrechner',
    'monatliche Rate berechnen',
    'Kreditvergleich',
  ],
  openGraph: {
    title: 'Kreditrechner — CalcFree Deutschland',
    description:
      'Berechnen Sie monatliche Kreditraten, Gesamtzinsen und sehen Sie den Tilgungsplan. Kostenlos, schnell, ohne Anmeldung.',
    url: 'https://calcfree.org/de/rechner/kredit',
  },
  alternates: {
    canonical: 'https://calcfree.org/de/rechner/kredit',
    languages: {
      en: 'https://calcfree.org/calculators/loan',
      'pt-BR': 'https://calcfree.org/pt-br/calculadoras/financiamento',
      de: 'https://calcfree.org/de/rechner/kredit',
    },
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

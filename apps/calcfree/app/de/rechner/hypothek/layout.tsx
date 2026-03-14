import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Hypothekenrechner — Baufinanzierungsrechner',
  description:
    'Berechnen Sie Ihre monatliche Hypothekenrate, Gesamtzinsen und sehen Sie den Tilgungsplan für Ihre Baufinanzierung. Kostenloser Hypothekenrechner.',
  keywords: [
    'Hypothekenrechner',
    'Baufinanzierungsrechner',
    'Immobilienfinanzierung',
    'Tilgungsplan',
    'monatliche Rate berechnen',
  ],
  openGraph: {
    title: 'Hypothekenrechner — CalcFree Deutschland',
    description:
      'Berechnen Sie Ihre monatliche Hypothekenrate und sehen Sie den Tilgungsplan. Kostenlos, schnell, ohne Anmeldung.',
    url: 'https://calcfree.org/de/rechner/hypothek',
  },
  alternates: {
    canonical: 'https://calcfree.org/de/rechner/hypothek',
    languages: {
      en: 'https://calcfree.org/calculators/loan',
      de: 'https://calcfree.org/de/rechner/hypothek',
    },
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Gehaltsrechner — Brutto Netto Rechner',
  description:
    'Rechnen Sie zwischen Stundenlohn, Tageslohn, Wochenlohn, Monatslohn und Jahresgehalt um. Kostenloser Gehaltsrechner.',
  keywords: [
    'Gehaltsrechner',
    'Brutto Netto Rechner',
    'Stundenlohn berechnen',
    'Monatsgehalt berechnen',
    'Jahresgehalt berechnen',
  ],
  openGraph: {
    title: 'Gehaltsrechner — CalcFree Deutschland',
    description:
      'Rechnen Sie zwischen verschiedenen Gehaltsperioden um. Kostenlos, schnell, ohne Anmeldung.',
    url: 'https://calcfree.org/de/rechner/gehalt',
  },
  alternates: {
    canonical: 'https://calcfree.org/de/rechner/gehalt',
    languages: {
      en: 'https://calcfree.org/calculators/salary',
      de: 'https://calcfree.org/de/rechner/gehalt',
    },
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Prozentrechner — Kostenlos Prozente berechnen',
  description:
    'Berechnen Sie Prozentsätze schnell und einfach. Was ist X% von Y? Prozentuale Änderung berechnen. Kostenloser Prozentrechner.',
  keywords: [
    'Prozentrechner',
    'Prozent berechnen',
    'Prozentsatz berechnen',
    'prozentuale Änderung',
    'Prozentrechnung',
  ],
  openGraph: {
    title: 'Prozentrechner — CalcFree Deutschland',
    description:
      'Berechnen Sie Prozentsätze schnell und einfach in drei verschiedenen Modi. Kostenlos, schnell, ohne Anmeldung.',
    url: 'https://calcfree.org/de/rechner/prozent',
  },
  alternates: {
    canonical: 'https://calcfree.org/de/rechner/prozent',
    languages: {
      en: 'https://calcfree.org/calculators/percentage',
      de: 'https://calcfree.org/de/rechner/prozent',
    },
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

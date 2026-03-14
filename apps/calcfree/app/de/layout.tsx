import type { Metadata } from 'next';
import { DeHeader } from './components/DeHeader';
import { DeFooter } from './components/DeFooter';

export const metadata: Metadata = {
  title: {
    default: 'CalcFree — Kostenlose Online-Rechner',
    template: '%s | CalcFree Deutschland',
  },
  description:
    'Kostenlose Online-Rechner für Finanzen, Zinsen, Gehalt und mehr. Schnell, genau, ohne Anmeldung.',
  keywords:
    'Online-Rechner, kostenloser Rechner, Zinsrechner, Kreditrechner, Prozentrechner, BMI Rechner, Gehaltsrechner, Hypothekenrechner',
  openGraph: {
    title: 'CalcFree — Kostenlose Online-Rechner',
    description:
      'Kostenlose Online-Rechner für Finanzen, Zinsen, Gehalt und mehr.',
    url: 'https://calcfree.org/de',
    siteName: 'CalcFree Deutschland',
    locale: 'de_DE',
    type: 'website',
  },
  alternates: {
    canonical: 'https://calcfree.org/de',
    languages: {
      en: 'https://calcfree.org',
      'pt-BR': 'https://calcfree.org/pt-br',
      es: 'https://calcfree.org/es',
      de: 'https://calcfree.org/de',
      fr: 'https://calcfree.org/fr',
    },
  },
};

export default function DeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div lang="de">
      <DeHeader />
      <main className="flex-1">{children}</main>
      <DeFooter />
    </div>
  );
}

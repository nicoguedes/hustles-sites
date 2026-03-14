import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'BMI Rechner — Body Mass Index berechnen',
  description:
    'Berechnen Sie Ihren Body Mass Index (BMI) und erfahren Sie, ob Sie unter-, normal- oder übergewichtig sind. Kostenloser BMI Rechner.',
  keywords: [
    'BMI Rechner',
    'Body Mass Index berechnen',
    'BMI berechnen',
    'Gewichtsrechner',
    'Idealgewicht berechnen',
  ],
  openGraph: {
    title: 'BMI Rechner — CalcFree Deutschland',
    description:
      'Berechnen Sie Ihren BMI und erfahren Sie Ihre Gewichtskategorie. Kostenlos, schnell, ohne Anmeldung.',
    url: 'https://calcfree.org/de/rechner/bmi',
  },
  alternates: {
    canonical: 'https://calcfree.org/de/rechner/bmi',
    languages: {
      en: 'https://calcfree.org/calculators/bmi',
      de: 'https://calcfree.org/de/rechner/bmi',
    },
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

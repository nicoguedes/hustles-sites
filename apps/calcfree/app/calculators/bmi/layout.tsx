import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'BMI Calculator — Free Body Mass Index Tool',
  description:
    'Calculate your Body Mass Index (BMI) with our free calculator. Supports metric and imperial units with color-coded results.',
  keywords: [
    'BMI calculator',
    'body mass index',
    'BMI chart',
    'weight calculator',
    'health calculator',
  ],
  openGraph: {
    title: 'BMI Calculator — CalcFree',
    description:
      'Calculate your Body Mass Index (BMI) with our free calculator. Free, fast, no sign-up.',
    url: 'https://calcfree.org/calculators/bmi',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

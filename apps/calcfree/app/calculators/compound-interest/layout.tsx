import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Compound Interest Calculator — Free Investment Growth Tool',
  description:
    'Calculate compound interest on your savings and investments. See how your money grows over time with our free compound interest calculator.',
  keywords: [
    'compound interest calculator',
    'investment calculator',
    'savings calculator',
    'interest calculator',
    'compound growth',
  ],
  openGraph: {
    title: 'Compound Interest Calculator — CalcFree',
    description:
      'Calculate compound interest on your savings and investments. Free, fast, no sign-up.',
    url: 'https://calcfree.org/calculators/compound-interest',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

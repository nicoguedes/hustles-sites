import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Loan Calculator — Free Mortgage & Loan Payment Tool',
  description:
    'Calculate monthly loan payments, total interest, and view amortization schedules. Free loan and mortgage calculator.',
  keywords: [
    'loan calculator',
    'mortgage calculator',
    'loan payment calculator',
    'amortization calculator',
    'monthly payment calculator',
  ],
  openGraph: {
    title: 'Loan Calculator — CalcFree',
    description:
      'Calculate monthly loan payments, total interest, and view amortization schedules. Free, fast, no sign-up.',
    url: 'https://calcfree.org/calculators/loan',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Salary Calculator — Convert Hourly to Annual & More',
  description:
    'Convert between hourly, daily, weekly, biweekly, monthly, and annual salary. Free salary converter tool.',
  keywords: [
    'salary calculator',
    'hourly to annual',
    'annual to hourly',
    'wage calculator',
    'pay calculator',
    'salary converter',
  ],
  openGraph: {
    title: 'Salary Calculator — CalcFree',
    description:
      'Convert between hourly, daily, weekly, biweekly, monthly, and annual salary. Free, fast, no sign-up.',
    url: 'https://calcfree.org/calculators/salary',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

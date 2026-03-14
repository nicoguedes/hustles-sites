import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Percentage Calculator — Free Online Percentage Tool',
  description:
    'Calculate percentages easily. Find X% of Y, what percent X is of Y, and percentage change between two numbers.',
  keywords: [
    'percentage calculator',
    'percent calculator',
    'percentage change',
    'percent of number',
    'calculate percentage',
  ],
  openGraph: {
    title: 'Percentage Calculator — CalcFree',
    description:
      'Calculate percentages easily with three different modes. Free, fast, no sign-up.',
    url: 'https://calcfree.org/calculators/percentage',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

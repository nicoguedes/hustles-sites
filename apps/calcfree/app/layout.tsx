import type { Metadata } from 'next';
import { Outfit, DM_Sans } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from './components/ThemeProvider';
import { SentryInit } from '@hustles/ui/sentry';

const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit', display: 'swap' });
const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans', display: 'swap' });

export const metadata: Metadata = {
  title: {
    default: 'CalcFree \u2014 Free Online Calculators',
    template: '%s | CalcFree',
  },
  description:
    'Free online calculators for finance, health, math, and more. Fast, accurate, no sign-up required.',
  keywords: [
    'free calculator',
    'online calculator',
    'financial calculator',
    'math calculator',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://calcfree.org',
    siteName: 'CalcFree',
    title: 'CalcFree \u2014 Free Online Calculators',
    description:
      'Free online calculators for finance, health, math, and more. Fast, accurate, no sign-up required.',
    images: [
      {
        url: 'https://calcfree.org/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'CalcFree \u2014 Free Online Calculators',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CalcFree \u2014 Free Online Calculators',
    description:
      'Free online calculators for finance, health, math, and more.',
    images: ['https://calcfree.org/og-image.jpg'],
  },
  metadataBase: new URL('https://calcfree.org'),
  icons: {
    icon: '/favicon.svg',
  },
  other: {
    'google-adsense-account': 'ca-pub-5145090180776915',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={`${outfit.variable} ${dmSans.variable}`}>
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5145090180776915"
          crossOrigin="anonymous"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  // Static export renders <html lang="en"> for every page; fix it per locale path.
                  var seg = location.pathname.split('/')[1];
                  var langs = { 'en': 'en', 'pt-br': 'pt-BR', 'es': 'es', 'de': 'de', 'fr': 'fr' };
                  if (langs[seg]) document.documentElement.lang = langs[seg];
                } catch (e) {}
                try {
                  var mode = localStorage.getItem('theme');
                  if (mode === 'dark' || (!mode && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                    document.documentElement.classList.add('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body
        className="flex min-h-screen flex-col bg-white font-sans text-gray-900 antialiased dark:bg-gray-950 dark:text-gray-100"
      >
        <SentryInit site="calcfree" />
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

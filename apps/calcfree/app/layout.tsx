import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ThemeProvider } from './components/ThemeProvider';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'CalcFree — Free Online Calculators',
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
    title: 'CalcFree — Free Online Calculators',
    description:
      'Free online calculators for finance, health, math, and more. Fast, accurate, no sign-up required.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'CalcFree — Free Online Calculators',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CalcFree — Free Online Calculators',
    description:
      'Free online calculators for finance, health, math, and more.',
    images: ['/og-image.png'],
  },
  metadataBase: new URL('https://calcfree.org'),
  icons: {
    icon: '/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Google AdSense — uncomment and replace with your client ID */}
        {/* <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX"
          crossOrigin="anonymous"
        /> */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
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
        className={`${inter.className} flex min-h-screen flex-col bg-white text-gray-900 antialiased dark:bg-gray-950 dark:text-gray-100`}
      >
        <ThemeProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}

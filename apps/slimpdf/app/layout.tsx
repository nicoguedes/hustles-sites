import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Instrument_Sans } from 'next/font/google';
import './globals.css';
import { SentryInit } from '@hustles/ui/sentry';

const plusJakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-plus-jakarta', display: 'swap' });
const instrumentSans = Instrument_Sans({ subsets: ['latin'], variable: '--font-instrument', display: 'swap' });

export const metadata: Metadata = {
  title: {
    default: 'SlimPDF — Free PDF & Image Tools Online',
    template: '%s | SlimPDF',
  },
  description:
    'Free online PDF and image tools. Compress, merge, resize, and convert files directly in your browser. 100% private — your files never leave your device.',
  metadataBase: new URL('https://slimpdf.org'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://slimpdf.org',
    siteName: 'SlimPDF',
    title: 'SlimPDF — Free PDF & Image Tools Online',
    description: 'Free online PDF and image tools. Compress, merge, resize, and convert files directly in your browser. 100% private.',
    images: [{ url: 'https://slimpdf.org/og-image.png', width: 1200, height: 630, alt: 'SlimPDF — Free PDF & Image Tools Online' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SlimPDF — Free PDF & Image Tools Online',
    description: 'Free online PDF and image tools. Compress, merge, resize, and convert files directly in your browser.',
    images: ['https://slimpdf.org/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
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
        <meta name="google-adsense-account" content="ca-pub-5145090180776915" />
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
                  var mode = localStorage.getItem('theme');
                  if (mode === 'dark' || (!mode && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                    document.documentElement.classList.add('dark');
                  }
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
      <body
        className={`${plusJakarta.variable} ${instrumentSans.variable} font-sans bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 min-h-screen flex flex-col`}
      >
        <SentryInit site="slimpdf" />
        {children}
      </body>
    </html>
  );
}

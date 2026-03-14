import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from './components/Header';
import Footer from './components/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'SlimPDF — Free PDF & Image Tools Online',
    template: '%s | SlimPDF',
  },
  description:
    'Free online PDF and image tools. Compress, merge, resize, and convert files directly in your browser. 100% private — your files never leave your device.',
  keywords: [
    'pdf tools',
    'compress pdf',
    'merge pdf',
    'image compressor',
    'resize image',
    'convert image',
    'free pdf tools',
    'online pdf editor',
  ],
  openGraph: {
    title: 'SlimPDF — Free PDF & Image Tools Online',
    description:
      'Free online PDF and image tools. Compress, merge, resize, and convert files directly in your browser.',
    url: 'https://slimpdf.org',
    siteName: 'SlimPDF',
    type: 'website',
    locale: 'en_US',
    images: [{ url: '/og-image.png' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SlimPDF — Free PDF & Image Tools Online',
    description:
      'Free online PDF and image tools. 100% private — files never leave your browser.',
    images: ['/og-image.png'],
  },
  metadataBase: new URL('https://slimpdf.org'),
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
        {/* AdSense placeholder */}
        {/* <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXX" crossOrigin="anonymous"></script> */}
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
        className={`${inter.className} bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 min-h-screen flex flex-col`}
      >
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

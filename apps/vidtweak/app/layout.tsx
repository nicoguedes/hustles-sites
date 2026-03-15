import type { Metadata } from 'next';
import { Sora, Nunito_Sans } from 'next/font/google';
import './globals.css';
import { SentryInit } from '@hustles/ui/sentry';

const sora = Sora({ subsets: ['latin'], variable: '--font-sora', display: 'swap' });
const nunitoSans = Nunito_Sans({ subsets: ['latin'], variable: '--font-nunito-sans', display: 'swap' });

export const metadata: Metadata = {
  title: {
    default: 'VidTweak — Free Online Video Tools',
    template: '%s | VidTweak',
  },
  description:
    'Free online video tools. Compress, convert, trim, crop, speed up, and edit videos directly in your browser. 100% private — your files never leave your device.',
  metadataBase: new URL('https://vidtweak.com'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://vidtweak.com',
    siteName: 'VidTweak',
    title: 'VidTweak — Free Online Video Tools',
    description: 'Free online video tools. Compress, convert, trim, crop, speed up, and edit videos directly in your browser. 100% private.',
    images: [{ url: 'https://vidtweak.com/og-image.jpg', width: 1200, height: 630, alt: 'VidTweak — Free Online Video Tools' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VidTweak — Free Online Video Tools',
    description: 'Free online video tools. Compress, convert, trim, crop, speed up, and edit videos directly in your browser.',
    images: ['https://vidtweak.com/og-image.jpg'],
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
        className={`${sora.variable} ${nunitoSans.variable} font-sans bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 min-h-screen flex flex-col`}
      >
        <SentryInit site="vidtweak" />
        {children}
      </body>
    </html>
  );
}

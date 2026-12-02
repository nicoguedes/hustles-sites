import type { Metadata } from 'next';
import HtmlShell from '../components/HtmlShell';
import { homeAlternates } from '../i18n/seo';

// `/` renders the English homepage for backward compatibility. It is a duplicate of
// `/en`, so it canonicalizes to `/en` (which carries the full hreflang set).
export const metadata: Metadata = {
  title: {
    absolute: 'VidTweak — Free Online Video Tools',
    template: '%s | VidTweak',
  },
  description:
    'Free online video tools. Compress, convert, trim, crop, speed up, and edit videos directly in your browser. 100% private — your files never leave your device.',
  metadataBase: new URL('https://vidtweak.com'),
  alternates: homeAlternates('en'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://vidtweak.com/en',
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
  other: {
    'google-adsense-account': 'ca-pub-5145090180776915',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <HtmlShell lang="en">{children}</HtmlShell>;
}

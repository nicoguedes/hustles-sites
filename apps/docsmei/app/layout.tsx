import type { Metadata } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from './components/ThemeProvider';
import { Header } from './components/Header';
import { Footer } from './components/Footer';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const plusJakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-plus-jakarta', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL('https://docsmei.com'),
  title: {
    default: 'DocsMEI - Documentos e Contratos para MEI Online Grátis',
    template: '%s | DocsMEI',
  },
  description:
    'Documentos profissionais grátis para MEI e autônomos: orçamentos, contratos de prestação de serviços e locação, declarações, procurações e calculadora DAS-MEI 2026.',
  keywords: [
    'documentos para mei',
    'modelo de orçamento',
    'contrato de prestação de serviços',
    'contrato de locação',
    'declaração de residência',
    'procuração simples',
    'das mei 2026',
    'gerador de documentos grátis',
    'modelo de contrato',
    'autônomo',
    'microempreendedor individual',
  ],
  authors: [{ name: 'DocsMEI' }],
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://docsmei.com',
    siteName: 'DocsMEI',
    title: 'DocsMEI - Documentos e Contratos para MEI Online Grátis',
    description:
      'Crie orçamentos, contratos, declarações e procurações em PDF. Calculadora DAS-MEI 2026. 100% grátis e processado no seu navegador.',
    images: [
      {
        url: 'https://docsmei.com/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'DocsMEI - Documentos para MEI e autônomos',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DocsMEI - Documentos e Contratos para MEI Online Grátis',
    description:
      'Crie orçamentos, contratos, declarações e procurações em PDF. Calculadora DAS-MEI 2026. Grátis.',
    images: ['https://docsmei.com/og-image.jpg'],
  },
  alternates: {
    canonical: 'https://docsmei.com',
  },
  robots: {
    index: true,
    follow: true,
  },
  other: {
    'google-adsense-account': 'ca-pub-5145090180776915',
  },
  icons: {
    icon: '/favicon.svg',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${plusJakarta.variable}`}>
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
      <body className="min-h-screen flex flex-col font-sans antialiased">
        <ThemeProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from 'next';
import { Archivo, Figtree } from 'next/font/google';
import './globals.css';
import { SentryInit } from '@hustles/ui/sentry';
import { PwaRegister } from './components/InstallApp';

const archivo = Archivo({ subsets: ['latin'], variable: '--font-archivo', display: 'swap' });
const figtree = Figtree({ subsets: ['latin'], variable: '--font-figtree', display: 'swap' });

export const viewport: Viewport = {
  themeColor: '#030712',
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://custokm.com.br'),
  title: {
    default: 'Calcular Corrida Uber e 99 — Calculadora Motorista de App | CustoKm',
    template: '%s | CustoKm',
  },
  description:
    'Calculadora gratuita para calcular corrida Uber e 99. Simulador de corrida com lucro real, custo por km e ganho por hora. Aplicativo para calcular corrida Uber direto no navegador.',
  keywords: [
    'calcular corrida uber',
    'aplicativo para calcular corrida uber',
    'simulador de corrida uber',
    'calculadora uber e 99',
    'calculadora motorista app',
    'custo por km uber',
    'custo por km 99',
    'quanto ganha motorista uber',
    'lucro motorista aplicativo',
    'calculadora corrida uber',
    'vale a pena corrida uber',
    'simulador uber motorista',
    'aceitar corrida uber',
    'custo km motorista',
    'calculadora uber',
    'calculadora 99',
    'ganho por corrida',
    'motorista de aplicativo',
    'lucro real uber',
  ],
  authors: [{ name: 'CustoKm' }],
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://custokm.com.br',
    siteName: 'CustoKm',
    title: 'Calcular Corrida Uber e 99 — Simulador e Calculadora Grátis',
    description:
      'Simulador gratuito para calcular corrida Uber e 99. Descubra o lucro real, custo por km e ganho por hora como motorista de aplicativo.',
    images: [{ url: 'https://custokm.com.br/og-image.jpg', width: 1200, height: 630, alt: 'CustoKm - Calculadora Motorista de App' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Calcular Corrida Uber e 99 — Simulador e Calculadora Grátis',
    description:
      'Simulador gratuito para calcular corrida Uber e 99. Descubra o lucro real, custo por km e ganho por hora como motorista de aplicativo.',
    images: ['https://custokm.com.br/og-image.jpg'],
  },
  robots: { index: true, follow: true },
  other: {
    'google-adsense-account': 'ca-pub-5145090180776915',
  },
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }, { url: '/icon-192.png', sizes: '192x192', type: 'image/png' }],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
  },
  // PWA no iPhone: abre em tela cheia com o nome "CustoKm"
  appleWebApp: { capable: true, title: 'CustoKm', statusBarStyle: 'black-translucent' },
};

const navLinks = [
  { href: '/simulador-preco-corrida-uber-99', label: 'Preço da Corrida' },
  { href: '/calculadoras/vale-a-pena-corrida', label: 'Calcular Corrida' },
  { href: '/calculadoras/custo-km', label: 'Custo por Km' },
  { href: '/preco-combustivel', label: 'Preço Combustível' },
  { href: '/diario', label: 'Diário' },
  { href: '/blog', label: 'Blog' },
];

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${archivo.variable} ${figtree.variable}`}>
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5145090180776915"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <SentryInit site="custokm" />
        <PwaRegister />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'Organization',
                  '@id': 'https://custokm.com.br/#organization',
                  name: 'CustoKm',
                  url: 'https://custokm.com.br',
                  logo: { '@type': 'ImageObject', url: 'https://custokm.com.br/logo-512.png', width: 512, height: 512 },
                  description: 'Calculadoras gratuitas para motoristas de Uber e 99: lucro real por corrida, custo por km e preço médio do combustível (ANP).',
                  email: 'contato@custokm.com.br',
                  areaServed: { '@type': 'Country', name: 'Brasil' },
                },
                {
                  '@type': 'WebSite',
                  '@id': 'https://custokm.com.br/#website',
                  url: 'https://custokm.com.br',
                  name: 'CustoKm',
                  inLanguage: 'pt-BR',
                  publisher: { '@id': 'https://custokm.com.br/#organization' },
                },
              ],
            }),
          }}
        />
        <header className="sticky top-0 z-50 w-full border-b border-gray-800 bg-gray-950/90 backdrop-blur-md">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <div className="flex h-14 items-center justify-between">
              <a href="/" className="flex items-center gap-2.5">
                <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden="true">
                  <rect width="32" height="32" rx="8" fill="#22c55e" />
                  <path d="M16 6c-1 0-2 .5-2.5 1.5L8 18h4l-1 8 9-11h-4.5l3-9H16z" fill="#052e16" />
                </svg>
                <span className="text-lg font-bold font-display">
                  <span className="text-white">Custo</span>
                  <span className="text-green-400">Km</span>
                </span>
              </a>
              <nav className="hidden sm:flex items-center gap-1">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-sm font-medium text-gray-400 hover:text-green-400 transition-colors px-3 py-2 rounded-lg hover:bg-gray-800/50"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
              <MobileMenu links={navLinks} />
            </div>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="border-t border-gray-800 bg-gray-950">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
            <div className="text-center">
              <p className="text-lg font-bold">
                <span className="text-white">Custo</span>
                <span className="text-green-400">Km</span>
              </p>
              <p className="mt-2 text-sm text-gray-500">
                Calculadora gratuita para motoristas de app. Saiba se a corrida vale a pena.
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-4 text-sm text-gray-500">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="hover:text-green-400 transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
              <div className="mt-3 flex flex-wrap justify-center gap-4 text-sm text-gray-600">
                <a href="/sobre" className="hover:text-green-400 transition-colors">Sobre</a>
                <a href="/privacidade" className="hover:text-green-400 transition-colors">Privacidade</a>
                <a href="/termos" className="hover:text-green-400 transition-colors">Termos de Uso</a>
              </div>
              <div className="mt-6 border-t border-gray-800 pt-6">
                <p className="text-xs font-medium text-gray-500 mb-3">Nossos Sites</p>
                <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
                  <a href="https://calcfree.org" target="_blank" rel="noopener" className="text-gray-500 hover:text-green-400 transition-colors" title="Calculadoras online gratuitas">CalcFree</a>
                  <a href="https://slimpdf.org" target="_blank" rel="noopener" className="text-gray-500 hover:text-green-400 transition-colors" title="Comprima e edite PDFs e imagens">SlimPDF</a>
                  <a href="https://geradorfacil.com" target="_blank" rel="noopener" className="text-gray-500 hover:text-green-400 transition-colors" title="Geradores online gratuitos">GeradorFacil</a>
                  <a href="https://calculepro.com.br" target="_blank" rel="noopener" className="text-gray-500 hover:text-green-400 transition-colors" title="Calculadoras trabalhistas e financeiras">CalculePro</a>
                </div>
              </div>
              <p className="mt-6 text-xs text-gray-700">
                &copy; {new Date().getFullYear()} CustoKm. Uso gratuito. As calculadoras rodam no seu celular, sem enviar seus dados.
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}

function MobileMenu({ links }: { links: { href: string; label: string }[] }) {
  return (
    <div className="sm:hidden">
      <details className="group">
        <summary className="list-none cursor-pointer p-2 rounded-lg hover:bg-gray-800">
          <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </summary>
        <div className="absolute right-4 top-12 w-56 bg-gray-900 rounded-xl shadow-2xl border border-gray-700 p-2 z-50">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="block px-4 py-2.5 text-sm text-gray-300 hover:bg-gray-800 hover:text-green-400 rounded-lg"
            >
              {link.label}
            </a>
          ))}
        </div>
      </details>
    </div>
  );
}

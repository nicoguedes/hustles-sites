import type { Metadata } from 'next';
import { Nunito, Source_Sans_3 } from 'next/font/google';
import './globals.css';
import { SentryInit } from '@hustles/ui/sentry';
import { ThemeProvider } from './components/ThemeProvider';
import { ThemeToggle } from './components/ThemeToggle';

const nunito = Nunito({ subsets: ['latin'], variable: '--font-nunito', display: 'swap' });
const sourceSans = Source_Sans_3({ subsets: ['latin'], variable: '--font-source-sans', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL('https://geradorfacil.com'),
  title: {
    default: 'GeradorFacil - Ferramentas Online Gratuitas',
    template: '%s | GeradorFacil',
  },
  description:
    'Ferramentas online gratuitas: gerador de CPF, CNPJ, senhas, QR Code, texto placeholder e muito mais. Rápido, fácil e seguro.',
  keywords: [
    'gerador online',
    'ferramentas online grátis',
    'gerador de cpf',
    'gerador de cnpj',
    'gerador de senha',
    'gerador de qr code',
    'contador de caracteres',
    'lorem ipsum',
  ],
  authors: [{ name: 'GeradorFacil' }],
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://geradorfacil.com',
    siteName: 'GeradorFacil',
    title: 'GeradorFacil - Ferramentas Online Gratuitas',
    description:
      'Ferramentas online gratuitas para o dia a dia. Gerador de CPF, CNPJ, senhas, QR Code e muito mais.',
    images: [{ url: 'https://geradorfacil.com/og-image.jpg', width: 1200, height: 630, alt: 'GeradorFacil - Ferramentas Online Gratuitas' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GeradorFacil - Ferramentas Online Gratuitas',
    description:
      'Ferramentas online gratuitas para o dia a dia. Gerador de CPF, CNPJ, senhas, QR Code e muito mais.',
    images: ['https://geradorfacil.com/og-image.jpg'],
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

const navLinks = [
  { href: '/geradores/cpf', label: 'CPF' },
  { href: '/geradores/cnpj', label: 'CNPJ' },
  { href: '/geradores/senha', label: 'Senha' },
  { href: '/geradores/qr-code', label: 'QR Code' },
  { href: '/geradores/uuid', label: 'UUID' },
  { href: '/geradores/lorem-ipsum', label: 'Texto' },
  { href: '/ferramentas/contador-caracteres', label: 'Contador' },
  { href: '/ferramentas/pj-vs-clt', label: 'PJ vs CLT' },
];

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${nunito.variable} ${sourceSans.variable}`}>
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
      <body className="min-h-screen flex flex-col font-sans">
        <SentryInit site="geradorfacil" />
        <ThemeProvider>
          <header className="sticky top-0 z-50 w-full border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-950/80 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex h-16 items-center justify-between">
                <a
                  href="/"
                  className="text-xl font-bold bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent"
                >
                  <span className="flex items-center gap-2">
                    <svg viewBox="0 0 36 36" className="h-8 w-8 shrink-0" aria-hidden="true">
                      <defs>
                        <linearGradient id="gf-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" style={{stopColor:'#059669'}}/>
                          <stop offset="100%" style={{stopColor:'#0D9488'}}/>
                        </linearGradient>
                      </defs>
                      <rect width="36" height="36" rx="8" fill="url(#gf-grad)"/>
                      <text x="18" y="26" textAnchor="middle" fontFamily="system-ui,-apple-system,sans-serif" fontWeight="800" fontSize="20" fill="white">G</text>
                    </svg>
                    <span className="text-xl font-bold font-display">
                      <span className="text-gray-900 dark:text-white">Gerador</span>
                      <span className="text-emerald-600 dark:text-emerald-400">Fácil</span>
                    </span>
                  </span>
                </a>
                <nav className="hidden md:flex items-center gap-1">
                  {navLinks.slice(0, 6).map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      className="text-sm font-medium text-gray-600 hover:text-emerald-600 dark:text-gray-400 dark:hover:text-emerald-400 transition-colors px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
                    >
                      {link.label}
                    </a>
                  ))}
                  <div className="w-px h-5 bg-gray-300 dark:bg-gray-700 mx-1" />
                  {navLinks.slice(6).map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      className="text-sm font-medium text-gray-600 hover:text-emerald-600 dark:text-gray-400 dark:hover:text-emerald-400 transition-colors px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
                    >
                      {link.label}
                    </a>
                  ))}
                  <div className="w-px h-5 bg-gray-300 dark:bg-gray-700 mx-1" />
                  <ThemeToggle />
                </nav>
                <div className="flex items-center gap-2 md:hidden">
                  <ThemeToggle />
                  <MobileMenu links={navLinks} />
                </div>
              </div>
            </div>
          </header>

          <main className="flex-1">{children}</main>

          <footer className="border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              <div className="text-center">
                <p className="text-lg font-semibold font-display bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
                  GeradorFacil
                </p>
                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                  Ferramentas online gratuitas para o dia a dia.
                </p>
                <div className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-gray-500 dark:text-gray-400">
                  {navLinks.map((link) => (
                    <a key={link.href} href={link.href} className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                      {link.label}
                    </a>
                  ))}
                </div>
                <div className="mt-4 flex justify-center gap-6 text-sm text-gray-500 dark:text-gray-400">
                  <a href="/sobre" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Sobre</a>
                  <a href="/privacidade" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Privacidade</a>
                  <a href="/termos" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Termos de Uso</a>
                </div>
                <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-800">
                  <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                    Nossos Sites
                  </p>
                  <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-gray-500 dark:text-gray-400">
                    <a href="https://calcfree.org" rel="noopener" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                      CalcFree <span className="text-xs text-gray-400 dark:text-gray-500">— Calculadoras online gratuitas</span>
                    </a>
                    <a href="https://slimpdf.org" rel="noopener" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                      SlimPDF <span className="text-xs text-gray-400 dark:text-gray-500">— Comprima e edite PDFs e imagens</span>
                    </a>
                    <a href="https://calculepro.com.br" rel="noopener" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                      CalculePro <span className="text-xs text-gray-400 dark:text-gray-500">— Calculadoras trabalhistas e financeiras</span>
                    </a>
                    <a href="https://custokm.com.br" rel="noopener" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                      CustoKm <span className="text-xs text-gray-400 dark:text-gray-500">— Calculadora para motoristas de app</span>
                    </a>
                  </div>
                </div>
                <p className="mt-6 text-xs text-gray-400 dark:text-gray-600">
                  &copy; {new Date().getFullYear()} GeradorFacil. Todos os direitos reservados. Uso gratuito.
                </p>
              </div>
            </div>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}

function MobileMenu({ links }: { links: { href: string; label: string }[] }) {
  return (
    <div>
      <details className="group">
        <summary className="list-none cursor-pointer p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
          <svg className="w-6 h-6 text-gray-600 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </summary>
        <div className="absolute right-4 top-14 w-56 bg-white dark:bg-gray-900 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 p-2 z-50">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg"
            >
              {link.label}
            </a>
          ))}
        </div>
      </details>
    </div>
  );
}

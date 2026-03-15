import type { Metadata } from 'next';
import { Nunito, Source_Sans_3 } from 'next/font/google';
import './globals.css';
import { SentryInit } from '@hustles/ui/sentry';
import { ThemeProvider } from './components/ThemeProvider';
import { ThemeToggle } from './components/ThemeToggle';
import { categories } from './tools-config';

const nunito = Nunito({ subsets: ['latin'], variable: '--font-nunito', display: 'swap' });
const sourceSans = Source_Sans_3({ subsets: ['latin'], variable: '--font-source-sans', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL('https://geradorfacil.com'),
  title: {
    default: 'GeradorFacil - Ferramentas Online Gratuitas',
    template: '%s | GeradorFacil',
  },
  description:
    'Ferramentas online gratuitas: gerador de CPF, CNPJ, RG, CNH, senhas, QR Code, validadores e muito mais. Rápido, fácil e seguro.',
  keywords: [
    'gerador online',
    'ferramentas online grátis',
    'gerador de cpf',
    'gerador de cnpj',
    'gerador de rg',
    'gerador de cnh',
    'gerador de senha',
    'gerador de qr code',
    'validador de cpf',
    'validador de cnpj',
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
      'Ferramentas online gratuitas para o dia a dia. Gerador de CPF, CNPJ, RG, senhas, QR Code e muito mais.',
    images: [{ url: 'https://geradorfacil.com/og-image.jpg', width: 1200, height: 630, alt: 'GeradorFacil - Ferramentas Online Gratuitas' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GeradorFacil - Ferramentas Online Gratuitas',
    description:
      'Ferramentas online gratuitas para o dia a dia. Gerador de CPF, CNPJ, RG, senhas, QR Code e muito mais.',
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
          {/* Header */}
          <header className="sticky top-0 z-50 w-full border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-950/80 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex h-14 items-center justify-between">
                {/* Logo */}
                <a href="/" className="flex items-center gap-2 shrink-0">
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
                  <span className="text-lg font-bold font-display">
                    <span className="text-gray-900 dark:text-white">Gerador</span>
                    <span className="text-emerald-600 dark:text-emerald-400">Fácil</span>
                  </span>
                </a>

                {/* Desktop Nav - Category Dropdowns */}
                <nav className="hidden lg:flex items-center gap-0.5">
                  {categories.map((cat) => (
                    <div key={cat.id} className="group relative">
                      <button className="flex items-center gap-1 text-sm font-medium text-gray-600 hover:text-emerald-600 dark:text-gray-400 dark:hover:text-emerald-400 transition-colors px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
                        {cat.title.replace('Geradores de ', '').replace('Ferramentas de ', '')}
                        <svg className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                      {/* Dropdown */}
                      <div className="invisible group-hover:visible opacity-0 group-hover:opacity-100 absolute top-full left-0 pt-1 transition-all duration-150 z-50">
                        <div className="bg-white dark:bg-gray-900 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 p-2 min-w-[240px]">
                          <p className="px-3 py-1.5 text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                            {cat.title}
                          </p>
                          {cat.tools.map((tool) => (
                            <a
                              key={tool.id}
                              href={tool.href}
                              className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 hover:text-emerald-700 dark:hover:text-emerald-300 rounded-lg transition-colors"
                            >
                              <span>{tool.shortTitle}</span>
                              {tool.badge && (
                                <span className="ml-auto px-1.5 py-0.5 text-[10px] font-medium bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300 rounded">
                                  {tool.badge}
                                </span>
                              )}
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                  <div className="w-px h-5 bg-gray-300 dark:bg-gray-700 mx-1" />
                  <ThemeToggle />
                </nav>

                {/* Mobile */}
                <div className="flex items-center gap-2 lg:hidden">
                  <ThemeToggle />
                  <MobileMenu />
                </div>
              </div>
            </div>
          </header>

          <main className="flex-1">{children}</main>

          {/* Footer */}
          <footer className="border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              {/* Footer tool links by category */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 mb-10">
                {categories.map((cat) => (
                  <div key={cat.id}>
                    <p className="text-xs font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-3">
                      {cat.title.replace('Geradores de ', '').replace('Ferramentas de ', '')}
                    </p>
                    <ul className="space-y-1.5">
                      {cat.tools.map((tool) => (
                        <li key={tool.id}>
                          <a href={tool.href} className="text-sm text-gray-500 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                            {tool.shortTitle}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Bottom bar */}
              <div className="border-t border-gray-200 dark:border-gray-800 pt-8">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-semibold font-display bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
                      GeradorFacil
                    </span>
                    <span className="text-sm text-gray-400 dark:text-gray-500">
                      — Ferramentas online gratuitas
                    </span>
                  </div>
                  <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                    <a href="/sobre" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Sobre</a>
                    <a href="/privacidade" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Privacidade</a>
                    <a href="/termos" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Termos de Uso</a>
                  </div>
                </div>

                {/* Sister sites */}
                <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-800">
                  <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-gray-500 dark:text-gray-400">
                    <a href="https://calcfree.org" rel="noopener" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                      CalcFree
                    </a>
                    <a href="https://slimpdf.org" rel="noopener" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                      SlimPDF
                    </a>
                    <a href="https://calculepro.com.br" rel="noopener" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                      CalculePro
                    </a>
                    <a href="https://custokm.com.br" rel="noopener" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                      CustoKm
                    </a>
                  </div>
                </div>

                <p className="mt-6 text-xs text-gray-400 dark:text-gray-600 text-center">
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

function MobileMenu() {
  return (
    <div>
      <details className="group">
        <summary className="list-none cursor-pointer p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
          <svg className="w-6 h-6 text-gray-600 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </summary>
        <div className="absolute right-4 top-14 w-72 max-h-[80vh] overflow-y-auto bg-white dark:bg-gray-900 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 p-3 z-50">
          {categories.map((cat) => (
            <div key={cat.id} className="mb-3 last:mb-0">
              <p className="px-3 py-1.5 text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                {cat.title}
              </p>
              <div className="grid grid-cols-2 gap-0.5">
                {cat.tools.map((tool) => (
                  <a
                    key={tool.id}
                    href={tool.href}
                    className="px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 hover:text-emerald-700 dark:hover:text-emerald-300 rounded-lg transition-colors"
                  >
                    {tool.shortTitle}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </details>
    </div>
  );
}

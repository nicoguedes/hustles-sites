import type { Metadata } from 'next';
import { Lexend, Karla } from 'next/font/google';
import './globals.css';
import { SentryInit } from '@hustles/ui/sentry';

const lexend = Lexend({ subsets: ['latin'], variable: '--font-lexend', display: 'swap' });
const karla = Karla({ subsets: ['latin'], variable: '--font-karla', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL('https://calculepro.com.br'),
  title: {
    default: 'CalculePro - Calculadoras Online Gratuitas',
    template: '%s | CalculePro',
  },
  description:
    'Calculadoras online gratuitas: salário líquido, rescisão trabalhista, férias, horas extras, porcentagem e IMC. Resultados precisos e atualizados.',
  keywords: [
    'calculadora online',
    'calculadora salário líquido',
    'calculadora rescisão',
    'calculadora férias',
    'calculadora horas extras',
    'calculadora porcentagem',
    'calculadora imc',
    'calculadora motorista app',
    'ferramentas online grátis',
  ],
  authors: [{ name: 'CalculePro' }],
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://calculepro.com.br',
    siteName: 'CalculePro',
    title: 'CalculePro - Calculadoras Online Gratuitas',
    description:
      'Calculadoras online gratuitas para o dia a dia. Salário líquido, rescisão, férias, horas extras e mais.',
    images: [{ url: 'https://calculepro.com.br/og-image.jpg', width: 1200, height: 630, alt: 'CalculePro - Calculadoras Online Gratuitas' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CalculePro - Calculadoras Online Gratuitas',
    description:
      'Calculadoras online gratuitas para o dia a dia. Salário líquido, rescisão, férias, horas extras e mais.',
    images: ['https://calculepro.com.br/og-image.jpg'],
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
  { href: '/calculadoras/salario-liquido', label: 'Salário Líquido' },
  { href: '/calculadoras/rescisao-trabalhista', label: 'Rescisão' },
  { href: '/calculadoras/ferias', label: 'Férias' },
  { href: '/calculadoras/horas-extras', label: 'Horas Extras' },
  { href: '/calculadoras/porcentagem', label: 'Porcentagem' },
  { href: '/calculadoras/imc', label: 'IMC' },
  { href: '/calculadoras/custo-km-motorista', label: 'Motorista App' },
  { href: '/calculadoras/vale-a-pena-corrida', label: 'Vale a Pena?' },
  { href: '/calculadoras/juros-compostos', label: 'Juros Compostos' },
];

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${lexend.variable} ${karla.variable}`}>
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5145090180776915"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <SentryInit site="calculepro" />
        <header className="sticky top-0 z-50 w-full border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-950/80 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex h-16 items-center justify-between">
              <a
                href="/"
                className="flex items-center gap-2"
              >
                <svg viewBox="0 0 36 36" className="h-8 w-8 shrink-0" aria-hidden="true">
                  <defs>
                    <linearGradient id="cp-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" style={{stopColor:'#4f46e5'}}/>
                      <stop offset="100%" style={{stopColor:'#7c3aed'}}/>
                    </linearGradient>
                  </defs>
                  <rect width="36" height="36" rx="8" fill="url(#cp-grad)"/>
                  <text x="18" y="26" textAnchor="middle" fontFamily="system-ui,-apple-system,sans-serif" fontWeight="800" fontSize="20" fill="white">C</text>
                </svg>
                <span className="text-xl font-bold font-display">
                  <span className="text-gray-900 dark:text-white">Calcule</span>
                  <span className="text-indigo-600 dark:text-indigo-400">Pro</span>
                </span>
              </a>
              <nav className="hidden md:flex items-center gap-1">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-sm font-medium text-gray-600 hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400 transition-colors px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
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

        <footer className="border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center">
              <p className="text-lg font-semibold bg-gradient-to-r from-indigo-600 to-violet-500 bg-clip-text text-transparent">
                CalculePro
              </p>
              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                Calculadoras online gratuitas para o dia a dia.
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                {navLinks.map((link) => (
                  <a key={link.href} href={link.href} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                    {link.label}
                  </a>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap justify-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                <a href="/sobre" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Sobre
                </a>
                <a href="/privacidade" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Privacidade
                </a>
                <a href="/termos" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Termos de Uso
                </a>
                <a href="mailto:contato@calculepro.com.br" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Contato
                </a>
              </div>
              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-800">
                <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-3">
                  Nossos Sites
                </p>
                <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
                  <a href="https://calcfree.org" target="_blank" rel="noopener" className="text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors" title="Calculadoras online em vários idiomas">
                    CalcFree
                  </a>
                  <a href="https://slimpdf.org" target="_blank" rel="noopener" className="text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors" title="Comprima e edite PDFs e imagens">
                    SlimPDF
                  </a>
                  <a href="https://geradorfacil.com" target="_blank" rel="noopener" className="text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors" title="Geradores online gratuitos">
                    GeradorFacil
                  </a>
                  <a href="https://custokm.com.br" target="_blank" rel="noopener" className="text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors" title="Calculadora para motoristas de app">
                    CustoKm
                  </a>
                </div>
              </div>
              <p className="mt-6 text-xs text-gray-400 dark:text-gray-600">
                &copy; {new Date().getFullYear()} CalculePro. Todos os direitos reservados. Uso gratuito.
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
    <div className="md:hidden">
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

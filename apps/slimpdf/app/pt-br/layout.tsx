import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: {
    default: 'SlimPDF — Ferramentas PDF e Imagem Grátis',
    template: '%s | SlimPDF',
  },
  description:
    'Ferramentas online grátis para PDF e imagens. Comprimir, unir, redimensionar e converter arquivos diretamente no navegador. 100% privado — seus arquivos nunca saem do seu dispositivo.',
  keywords: [
    'ferramentas pdf',
    'comprimir pdf',
    'unir pdf',
    'comprimir imagem',
    'redimensionar imagem',
    'converter imagem',
    'ferramentas pdf grátis',
    'editor pdf online',
    'reduzir tamanho pdf',
    'compactar pdf',
  ],
  openGraph: {
    title: 'SlimPDF — Ferramentas PDF e Imagem Grátis',
    description:
      'Ferramentas online grátis para PDF e imagens. Comprimir, unir, redimensionar e converter arquivos diretamente no navegador.',
    url: 'https://slimpdf.org/pt-br',
    siteName: 'SlimPDF',
    type: 'website',
    locale: 'pt_BR',
    images: [{ url: '/og-image.png' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SlimPDF — Ferramentas PDF e Imagem Grátis',
    description:
      'Ferramentas online grátis para PDF e imagens. 100% privado — seus arquivos nunca saem do seu navegador.',
    images: ['/og-image.png'],
  },
  alternates: {
    canonical: 'https://slimpdf.org/pt-br',
    languages: {
      en: 'https://slimpdf.org',
      'pt-BR': 'https://slimpdf.org/pt-br',
      es: 'https://slimpdf.org/es',
      de: 'https://slimpdf.org/de',
      fr: 'https://slimpdf.org/fr',
    },
  },
};

const ferramentas = [
  { name: 'Comprimir PDF', href: '/pt-br/ferramentas/comprimir-pdf' },
  { name: 'Unir PDF', href: '/pt-br/ferramentas/unir-pdf' },
  { name: 'Comprimir Imagem', href: '/pt-br/ferramentas/comprimir-imagem' },
  { name: 'Redimensionar Imagem', href: '/pt-br/ferramentas/redimensionar-imagem' },
  { name: 'Converter Imagem', href: '/pt-br/ferramentas/converter-imagem' },
];

function HeaderPtBr() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-gray-950/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/pt-br" className="flex items-center gap-2 group">
            <svg viewBox="0 0 200 40" className="h-8" aria-label="SlimPDF">
              <defs>
                <linearGradient id="sp-grad-pt" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" style={{ stopColor: '#EA580C' }} />
                  <stop offset="100%" style={{ stopColor: '#DC2626' }} />
                </linearGradient>
              </defs>
              <rect width="36" height="36" rx="8" x="2" y="2" fill="url(#sp-grad-pt)" />
              <text x="20" y="28" textAnchor="middle" fontFamily="system-ui,-apple-system,sans-serif" fontWeight="800" fontSize="20" fill="white">S</text>
              <text x="48" y="28" fontFamily="system-ui,-apple-system,sans-serif" fontWeight="700" fontSize="22" fill="currentColor">Slim</text>
              <text x="97" y="28" fontFamily="system-ui,-apple-system,sans-serif" fontWeight="700" fontSize="22" fill="#EA580C">PDF</text>
            </svg>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {ferramentas.map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className="px-3 py-2 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-brand-600 dark:hover:text-brand-400 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                {tool.name}
              </Link>
            ))}
            <Link
              href="/"
              className="ml-2 px-3 py-2 text-xs font-medium text-gray-400 dark:text-gray-500 hover:text-brand-600 dark:hover:text-brand-400 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              EN
            </Link>
            <Link
              href="/es"
              className="px-3 py-2 text-xs font-medium text-gray-400 dark:text-gray-500 hover:text-brand-600 dark:hover:text-brand-400 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              ES
            </Link>
            <Link
              href="/de"
              className="px-3 py-2 text-xs font-medium text-gray-400 dark:text-gray-500 hover:text-brand-600 dark:hover:text-brand-400 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              DE
            </Link>
            <Link
              href="/fr"
              className="px-3 py-2 text-xs font-medium text-gray-400 dark:text-gray-500 hover:text-brand-600 dark:hover:text-brand-400 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              FR
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}

function FooterPtBr() {
  return (
    <footer className="border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-red-500 flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                </svg>
              </div>
              <span className="text-lg font-bold bg-gradient-to-r from-brand-500 to-red-500 bg-clip-text text-transparent">
                SlimPDF
              </span>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 max-w-xs">
              Ferramentas online grátis para PDF e imagens. Todo o processamento acontece no seu navegador — seus arquivos nunca saem do seu dispositivo.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-4">Ferramentas PDF</h3>
            <ul className="space-y-2">
              <li><Link href="/pt-br/ferramentas/comprimir-pdf" className="text-sm text-gray-500 dark:text-gray-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Comprimir PDF</Link></li>
              <li><Link href="/pt-br/ferramentas/unir-pdf" className="text-sm text-gray-500 dark:text-gray-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Unir PDF</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-4">Ferramentas de Imagem</h3>
            <ul className="space-y-2">
              <li><Link href="/pt-br/ferramentas/comprimir-imagem" className="text-sm text-gray-500 dark:text-gray-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Comprimir Imagem</Link></li>
              <li><Link href="/pt-br/ferramentas/redimensionar-imagem" className="text-sm text-gray-500 dark:text-gray-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Redimensionar Imagem</Link></li>
              <li><Link href="/pt-br/ferramentas/converter-imagem" className="text-sm text-gray-500 dark:text-gray-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Converter Imagem</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-400 dark:text-gray-500">
            &copy; {new Date().getFullYear()} SlimPDF. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-2 text-sm text-gray-400 dark:text-gray-500">
            <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 1a4.5 4.5 0 00-4.5 4.5V9H5a2 2 0 00-2 2v6a2 2 0 002 2h10a2 2 0 002-2v-6a2 2 0 00-2-2h-.5V5.5A4.5 4.5 0 0010 1zm3 8V5.5a3 3 0 10-6 0V9h6z" clipRule="evenodd" />
            </svg>
            Seus arquivos nunca saem do seu navegador
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function PtBrLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <HeaderPtBr />
      <main className="flex-1">{children}</main>
      <FooterPtBr />
    </>
  );
}

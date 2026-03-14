import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: {
    default: 'SlimPDF — Herramientas PDF e Imagen Gratis',
    template: '%s | SlimPDF',
  },
  description:
    'Herramientas online gratis para PDF e imágenes. Comprimir, unir, redimensionar y convertir archivos directamente en tu navegador. 100% privado.',
  keywords: [
    'herramientas pdf',
    'comprimir pdf',
    'unir pdf',
    'comprimir imagen',
    'redimensionar imagen',
    'convertir imagen',
    'herramientas pdf gratis',
    'editor pdf online',
  ],
  openGraph: {
    title: 'SlimPDF — Herramientas PDF e Imagen Gratis',
    description:
      'Herramientas online gratis para PDF e imágenes. Comprimir, unir, redimensionar y convertir archivos directamente en tu navegador.',
    url: 'https://slimpdf.org/es',
    siteName: 'SlimPDF',
    type: 'website',
    locale: 'es_ES',
    images: [{ url: '/og-image.png' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SlimPDF — Herramientas PDF e Imagen Gratis',
    description:
      'Herramientas online gratis para PDF e imágenes. 100% privado — los archivos nunca salen de tu navegador.',
    images: ['/og-image.png'],
  },
  alternates: {
    canonical: 'https://slimpdf.org/es',
    languages: {
      en: 'https://slimpdf.org',
      es: 'https://slimpdf.org/es',
    },
  },
};

const herramientas = [
  { name: 'Comprimir PDF', href: '/es/herramientas/comprimir-pdf' },
  { name: 'Unir PDF', href: '/es/herramientas/unir-pdf' },
  { name: 'Comprimir Imagen', href: '/es/herramientas/comprimir-imagen' },
  { name: 'Redimensionar Imagen', href: '/es/herramientas/redimensionar-imagen' },
  { name: 'Convertir Imagen', href: '/es/herramientas/convertir-imagen' },
];

function HeaderEs() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-gray-950/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/es" className="flex items-center gap-2 group">
            <svg viewBox="0 0 200 40" className="h-8" aria-label="SlimPDF">
              <defs>
                <linearGradient id="sp-grad-es" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" style={{ stopColor: '#EA580C' }} />
                  <stop offset="100%" style={{ stopColor: '#DC2626' }} />
                </linearGradient>
              </defs>
              <rect width="36" height="36" rx="8" x="2" y="2" fill="url(#sp-grad-es)" />
              <text x="20" y="28" textAnchor="middle" fontFamily="system-ui,-apple-system,sans-serif" fontWeight="800" fontSize="20" fill="white">S</text>
              <text x="48" y="28" fontFamily="system-ui,-apple-system,sans-serif" fontWeight="700" fontSize="22" fill="currentColor">Slim</text>
              <text x="97" y="28" fontFamily="system-ui,-apple-system,sans-serif" fontWeight="700" fontSize="22" fill="#EA580C">PDF</text>
            </svg>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {herramientas.map((tool) => (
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
          </nav>
        </div>
      </div>
    </header>
  );
}

function FooterEs() {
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
              Herramientas online gratis para PDF e imágenes. Todo el procesamiento ocurre en tu navegador — tus archivos nunca salen de tu dispositivo.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-4">Herramientas PDF</h3>
            <ul className="space-y-2">
              <li><Link href="/es/herramientas/comprimir-pdf" className="text-sm text-gray-500 dark:text-gray-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Comprimir PDF</Link></li>
              <li><Link href="/es/herramientas/unir-pdf" className="text-sm text-gray-500 dark:text-gray-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Unir PDF</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-4">Herramientas de Imagen</h3>
            <ul className="space-y-2">
              <li><Link href="/es/herramientas/comprimir-imagen" className="text-sm text-gray-500 dark:text-gray-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Comprimir Imagen</Link></li>
              <li><Link href="/es/herramientas/redimensionar-imagen" className="text-sm text-gray-500 dark:text-gray-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Redimensionar Imagen</Link></li>
              <li><Link href="/es/herramientas/convertir-imagen" className="text-sm text-gray-500 dark:text-gray-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Convertir Imagen</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-400 dark:text-gray-500">
            &copy; {new Date().getFullYear()} SlimPDF. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-2 text-sm text-gray-400 dark:text-gray-500">
            <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 1a4.5 4.5 0 00-4.5 4.5V9H5a2 2 0 00-2 2v6a2 2 0 002 2h10a2 2 0 002-2v-6a2 2 0 00-2-2h-.5V5.5A4.5 4.5 0 0010 1zm3 8V5.5a3 3 0 10-6 0V9h6z" clipRule="evenodd" />
            </svg>
            Tus archivos nunca salen de tu navegador
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function EsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <HeaderEs />
      <main className="flex-1">{children}</main>
      <FooterEs />
    </>
  );
}

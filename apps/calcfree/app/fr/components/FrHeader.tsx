'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useTheme } from '../../components/ThemeProvider';

const navLinks = [
  { href: '/fr/calculatrices/interet-compose', label: 'Intérêt composé' },
  { href: '/fr/calculatrices/pret', label: 'Prêt' },
  { href: '/fr/calculatrices/pourcentage', label: 'Pourcentage' },
  { href: '/fr/calculatrices/salaire', label: 'Salaire' },
  { href: '/fr/calculatrices/imc', label: 'IMC' },
  { href: '/fr/calculatrices/hypotheque', label: 'Hypothèque' },
];

export function FrHeader() {
  const { theme, toggle } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur-md dark:border-gray-800 dark:bg-gray-950/80">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link
          href="/fr"
          className="text-xl font-bold text-emerald-600 dark:text-emerald-400"
        >
          <img src="/logo.svg" alt="CalcFree France" className="h-8" />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-emerald-50 hover:text-emerald-700 dark:text-gray-400 dark:hover:bg-emerald-900/30 dark:hover:text-emerald-300"
            >
              {link.label}
            </Link>
          ))}

          {/* Language switcher */}
          <Link
            href="/"
            className="ml-2 rounded-lg px-2 py-1 text-xs font-medium text-gray-500 ring-1 ring-gray-300 transition-colors hover:bg-gray-100 dark:text-gray-400 dark:ring-gray-700 dark:hover:bg-gray-800"
            title="Switch to English"
          >
            EN
          </Link>
          <Link
            href="/pt-br"
            className="ml-1 rounded-lg px-2 py-1 text-xs font-medium text-gray-500 ring-1 ring-gray-300 transition-colors hover:bg-gray-100 dark:text-gray-400 dark:ring-gray-700 dark:hover:bg-gray-800"
            title="Mudar para Português"
          >
            PT
          </Link>

          <button
            onClick={toggle}
            className="ml-2 rounded-lg p-2 text-gray-500 transition-colors hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800"
            aria-label="Changer le thème"
          >
            {theme === 'dark' ? (
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            ) : (
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>
        </nav>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <Link
            href="/"
            className="rounded-lg px-2 py-1 text-xs font-medium text-gray-500 ring-1 ring-gray-300 transition-colors hover:bg-gray-100 dark:text-gray-400 dark:ring-gray-700 dark:hover:bg-gray-800"
            title="Switch to English"
          >
            EN
          </Link>
          <Link
            href="/pt-br"
            className="rounded-lg px-2 py-1 text-xs font-medium text-gray-500 ring-1 ring-gray-300 transition-colors hover:bg-gray-100 dark:text-gray-400 dark:ring-gray-700 dark:hover:bg-gray-800"
            title="Mudar para Português"
          >
            PT
          </Link>
          <button
            onClick={toggle}
            className="rounded-lg p-2 text-gray-500 transition-colors hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800"
            aria-label="Changer le thème"
          >
            {theme === 'dark' ? (
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            ) : (
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg p-2 text-gray-500 transition-colors hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800"
            aria-label="Ouvrir le menu"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {menuOpen && (
        <nav className="border-t border-gray-200 bg-white px-4 py-2 dark:border-gray-800 dark:bg-gray-950 lg:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block rounded-lg px-3 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-emerald-50 hover:text-emerald-700 dark:text-gray-400 dark:hover:bg-emerald-900/30 dark:hover:text-emerald-300"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

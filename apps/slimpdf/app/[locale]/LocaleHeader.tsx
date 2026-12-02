'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { tools as toolDefs, pages as pageDefs, type Locale } from '../i18n/config';

/** Link the language switcher to the same tool/page in the other language, not just its homepage. */
function localizedPath(pathname: string | null, from: string, to: string): string {
  const home = to === 'en' ? '/' : `/${to}`;
  if (!pathname) return home;
  const slug = pathname.replace(/\/+$/, '').split('/')[2];
  if (!slug) return home;
  const def = [...toolDefs, ...pageDefs].find((d) => d.slugs[from as Locale] === slug);
  return def ? `/${to}/${def.slugs[to as Locale]}` : home;
}

interface NavTool {
  name: string;
  href: string;
}

interface LocaleConfigEntry {
  lang: string;
  name: string;
  shortName: string;
}

interface Props {
  locale: string;
  tools: NavTool[];
  locales: string[];
  localeConfig: Record<string, LocaleConfigEntry>;
}

export default function LocaleHeader({ locale, tools, locales, localeConfig }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const pathname = usePathname();

  function toggleDark() {
    const isDark = document.documentElement.classList.toggle('dark');
    setDarkMode(isDark);
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }

  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-gray-950/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href={locale === 'en' ? '/' : `/${locale}`} className="flex items-center gap-2 group font-display">
            <svg viewBox="0 0 200 40" className="h-8" aria-label="SlimPDF">
              <defs>
                <linearGradient id="sp-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" style={{ stopColor: '#EA580C' }} />
                  <stop offset="100%" style={{ stopColor: '#DC2626' }} />
                </linearGradient>
              </defs>
              <rect width="36" height="36" rx="8" x="2" y="2" fill="url(#sp-grad)" />
              <text x="20" y="28" textAnchor="middle" fontFamily="system-ui,-apple-system,sans-serif" fontWeight="800" fontSize="20" fill="white">S</text>
              <text x="48" y="28" fontFamily="system-ui,-apple-system,sans-serif" fontWeight="700" fontSize="22" fill="currentColor">Slim</text>
              <text x="97" y="28" fontFamily="system-ui,-apple-system,sans-serif" fontWeight="700" fontSize="22" fill="#EA580C">PDF</text>
            </svg>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {tools.map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className="px-3 py-2 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-brand-600 dark:hover:text-brand-400 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                {tool.name}
              </Link>
            ))}
            <div className="ml-2 flex items-center gap-1 border-l border-gray-200 dark:border-gray-700 pl-3">
              {locales.map((loc) => (
                <a
                  key={loc}
                  href={localizedPath(pathname, locale, loc)}
                  className={`rounded px-1.5 py-1 text-xs font-medium transition-colors ${
                    loc === locale
                      ? 'bg-brand-100 dark:bg-brand-900/30 text-brand-700 dark:text-brand-400'
                      : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white'
                  }`}
                  title={localeConfig[loc]?.name}
                >
                  {localeConfig[loc]?.shortName}
                </a>
              ))}
            </div>
            <button
              onClick={toggleDark}
              className="ml-1 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 transition-colors"
              aria-label="Toggle dark mode"
            >
              <svg className="w-5 h-5 hidden dark:block" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
              </svg>
              <svg className="w-5 h-5 block dark:hidden" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
              </svg>
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={toggleDark}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400"
              aria-label="Toggle dark mode"
            >
              <svg className="w-5 h-5 hidden dark:block" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
              </svg>
              <svg className="w-5 h-5 block dark:hidden" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
              </svg>
            </button>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400"
              aria-label="Open menu"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950">
          <nav className="px-4 py-3 space-y-1">
            {tools.map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                onClick={() => setMenuOpen(false)}
                className="block px-3 py-2 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-brand-600 dark:hover:text-brand-400 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                {tool.name}
              </Link>
            ))}
            <div className="pt-2 mt-2 border-t border-gray-200 dark:border-gray-700 flex items-center gap-2">
              {locales.map((loc) => (
                <a
                  key={loc}
                  href={localizedPath(pathname, locale, loc)}
                  className={`rounded px-2 py-1 text-xs font-medium transition-colors ${
                    loc === locale
                      ? 'bg-brand-100 dark:bg-brand-900/30 text-brand-700 dark:text-brand-400'
                      : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white'
                  }`}
                >
                  {localeConfig[loc]?.shortName}
                </a>
              ))}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

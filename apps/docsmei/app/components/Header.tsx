import { ThemeToggle } from './ThemeToggle';
import { tools } from './tools';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-950/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <a href="/" className="flex items-center gap-2 shrink-0">
            <svg viewBox="0 0 36 36" className="h-9 w-9 shrink-0" aria-hidden="true">
              <defs>
                <linearGradient id="dm-header-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" style={{ stopColor: '#4f46e5' }} />
                  <stop offset="100%" style={{ stopColor: '#1d4ed8' }} />
                </linearGradient>
              </defs>
              <rect width="36" height="36" rx="8" fill="url(#dm-header-grad)" />
              <rect x="10" y="7" width="16" height="21" rx="2" fill="white" />
              <rect x="13" y="11" width="10" height="1.4" rx="0.7" fill="#4f46e5" />
              <rect x="13" y="14" width="10" height="1.2" rx="0.6" fill="#94a3b8" />
              <rect x="13" y="16.5" width="10" height="1.2" rx="0.6" fill="#94a3b8" />
              <rect x="13" y="19" width="7" height="1.2" rx="0.6" fill="#94a3b8" />
            </svg>
            <span className="text-xl font-bold font-display">
              <span className="text-gray-900 dark:text-white">Docs</span>
              <span className="text-indigo-600 dark:text-indigo-400">MEI</span>
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-1">
            {tools.map((tool) => (
              <a
                key={tool.id}
                href={tool.href}
                className="text-sm font-medium text-gray-600 hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400 transition-colors px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                {tool.shortTitle}
              </a>
            ))}
            <div className="w-px h-5 bg-gray-300 dark:bg-gray-700 mx-1" />
            <ThemeToggle />
          </nav>

          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />
            <MobileMenu />
          </div>
        </div>
      </div>
    </header>
  );
}

function MobileMenu() {
  return (
    <details className="relative group">
      <summary className="list-none cursor-pointer p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
        <svg className="w-6 h-6 text-gray-600 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </summary>
      <div className="absolute right-0 top-12 w-72 max-h-[80vh] overflow-y-auto bg-white dark:bg-gray-900 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 p-3 z-50">
        <p className="px-3 py-1.5 text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
          Ferramentas
        </p>
        <div className="flex flex-col gap-0.5">
          {tools.map((tool) => (
            <a
              key={tool.id}
              href={tool.href}
              className="px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 hover:text-indigo-700 dark:hover:text-indigo-300 rounded-lg transition-colors"
            >
              {tool.shortTitle}
            </a>
          ))}
        </div>
      </div>
    </details>
  );
}

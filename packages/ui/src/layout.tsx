import { ReactNode } from 'react';

interface SiteLayoutProps {
  children: ReactNode;
  siteName: string;
  siteDescription: string;
  navLinks: { href: string; label: string }[];
  className?: string;
}

export function SiteHeader({ siteName, navLinks }: Pick<SiteLayoutProps, 'siteName' | 'navLinks'>) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-950/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <a href="/" className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            {siteName}
          </a>
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter({ siteName, siteDescription }: Pick<SiteLayoutProps, 'siteName' | 'siteDescription'>) {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <p className="text-lg font-semibold text-gray-900 dark:text-white">{siteName}</p>
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">{siteDescription}</p>
          <p className="mt-4 text-xs text-gray-400 dark:text-gray-600">
            &copy; {year} {siteName}. All rights reserved. Free to use.
          </p>
        </div>
      </div>
    </footer>
  );
}

interface ToolCardProps {
  title: string;
  description: string;
  href: string;
  icon: ReactNode;
  badge?: string;
}

export function ToolCard({ title, description, href, icon, badge }: ToolCardProps) {
  return (
    <a
      href={href}
      className="group relative flex flex-col p-6 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 hover:border-blue-300 dark:hover:border-blue-700 hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-200"
    >
      {badge && (
        <span className="absolute top-4 right-4 px-2 py-0.5 text-xs font-medium bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-full">
          {badge}
        </span>
      )}
      <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 text-blue-600 dark:text-blue-400 mb-4 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">{title}</h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{description}</p>
    </a>
  );
}

interface ToolLayoutProps {
  children: ReactNode;
  sidebar?: ReactNode;
}

export function ToolLayout({ children, sidebar }: ToolLayoutProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className={sidebar ? 'grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-8' : ''}>
        <main>{children}</main>
        {sidebar && <aside className="space-y-6">{sidebar}</aside>}
      </div>
    </div>
  );
}

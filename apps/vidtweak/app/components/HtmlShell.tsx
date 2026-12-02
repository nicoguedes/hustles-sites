import { Sora, Nunito_Sans } from 'next/font/google';
import { SentryInit } from '@hustles/ui/sentry';
import '../globals.css';

const sora = Sora({ subsets: ['latin'], variable: '--font-sora', display: 'swap' });
const nunitoSans = Nunito_Sans({ subsets: ['latin'], variable: '--font-nunito-sans', display: 'swap' });

/**
 * Shared <html>/<head>/<body> shell. Used by both root layouts — `app/(root)/layout.tsx`
 * for `/` and `app/[locale]/layout.tsx` for localized routes — so that each page is
 * rendered with the correct `<html lang>` attribute.
 */
export default function HtmlShell({ lang, children }: { lang: string; children: React.ReactNode }) {
  return (
    <html lang={lang} suppressHydrationWarning>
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
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
      <body
        className={`${sora.variable} ${nunitoSans.variable} font-sans bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 min-h-screen flex flex-col`}
      >
        <SentryInit site="vidtweak" />
        {children}
      </body>
    </html>
  );
}

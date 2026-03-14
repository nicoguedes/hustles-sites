import Link from 'next/link';
import { type Locale, locales, localeConfig, type ToolDef } from '../i18n/config';
import { type Dictionary } from '../i18n/dictionaries';

export function LocaleFooter({ locale, dict, tools }: { locale: Locale; dict: Dictionary; tools: ToolDef[] }) {
  const otherLocales = locales.filter((l) => l !== locale);

  // Split tools into two columns
  const half = Math.ceil(tools.length / 2);
  const col1 = tools.slice(0, half);
  const col2 = tools.slice(half);

  function toolLabel(tool: ToolDef) {
    return dict.cards.find((c) => c.id === tool.id)?.title || tool.id;
  }

  return (
    <footer className="border-t border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-900">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              {dict.footer.financial}
            </h3>
            <ul className="space-y-2">
              {col1.map((tool) => (
                <li key={tool.id}>
                  <Link href={`/${locale}/${tool.slugs[locale]}`} className="text-sm text-gray-600 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400">
                    {toolLabel(tool)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              {dict.footer.tools}
            </h3>
            <ul className="space-y-2">
              {col2.map((tool) => (
                <li key={tool.id}>
                  <Link href={`/${locale}/${tool.slugs[locale]}`} className="text-sm text-gray-600 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400">
                    {toolLabel(tool)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              {dict.footer.about}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {dict.footer.aboutText}
            </p>
            <div className="mt-3 flex flex-wrap gap-3">
              {otherLocales.map((l) => (
                <Link key={l} href={`/${l}`} className="inline-block text-sm text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300">
                  {localeConfig[l].name} &rarr;
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-200 pt-6 text-center text-sm text-gray-500 dark:border-gray-700 dark:text-gray-400">
          &copy; {new Date().getFullYear()} CalcFree. {dict.footer.rights}
        </div>
      </div>
    </footer>
  );
}

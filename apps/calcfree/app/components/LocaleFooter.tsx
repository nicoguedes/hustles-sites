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
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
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
              {{ en: 'Our Sites', 'pt-br': 'Nossos Sites', es: 'Nuestros Sitios', de: 'Unsere Seiten', fr: 'Nos Sites' }[locale]}
            </h3>
            <ul className="space-y-2">
              <li><a href="https://slimpdf.org" target="_blank" rel="noopener" className="text-sm text-gray-600 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400">SlimPDF — {locale === 'pt-br' ? 'Ferramentas de PDF e imagens grátis' : locale === 'es' ? 'Herramientas PDF e imagen gratis' : locale === 'de' ? 'Kostenlose PDF- & Bild-Tools' : locale === 'fr' ? 'Outils PDF et image gratuits' : 'Free PDF & Image Tools'}</a></li>
              <li><a href="https://geradorfacil.com" target="_blank" rel="noopener" className="text-sm text-gray-600 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400">GeradorFacil — Geradores online gratuitos</a></li>
              <li><a href="https://calculepro.com.br" target="_blank" rel="noopener" className="text-sm text-gray-600 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400">CalculePro — Calculadoras trabalhistas</a></li>
              <li><a href="https://custokm.com.br" target="_blank" rel="noopener" className="text-sm text-gray-600 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400">CustoKm — Calculadora para motoristas de app</a></li>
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
        <div className="mt-8 border-t border-gray-200 pt-6 dark:border-gray-700">
          <div className="mb-4 flex flex-wrap justify-center gap-4 text-sm">
            <Link href={`/${locale}/about`} className="text-gray-500 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400">
              {dict.footer.aboutUs}
            </Link>
            <Link href={`/${locale}/privacy`} className="text-gray-500 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400">
              {dict.footer.privacyPolicy}
            </Link>
            <Link href={`/${locale}/terms`} className="text-gray-500 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400">
              {dict.footer.termsOfUse}
            </Link>
          </div>
          <p className="text-center text-sm text-gray-500 dark:text-gray-400">
            &copy; {new Date().getFullYear()} CalcFree. {dict.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}

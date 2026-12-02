import { locales, localeConfig, type Locale } from './config';

export const BASE_URL = 'https://vidtweak.com';

/** Open Graph locale codes (language_TERRITORY) per site locale. */
export const ogLocales: Record<Locale, string> = {
  en: 'en_US',
  'pt-br': 'pt_BR',
  es: 'es_ES',
  de: 'de_DE',
  fr: 'fr_FR',
};

/**
 * Build `alternates` metadata (canonical + reciprocal hreflang set incl. x-default)
 * for a page that exists in every locale. `pathFor(loc)` returns the path after the
 * locale prefix ('' for the locale homepage).
 */
export function buildAlternates(current: Locale, pathFor: (loc: Locale) => string) {
  const url = (loc: Locale) => {
    const p = pathFor(loc);
    return p ? `${BASE_URL}/${loc}/${p}` : `${BASE_URL}/${loc}`;
  };
  const languages: Record<string, string> = {};
  for (const loc of locales) {
    languages[localeConfig[loc].lang] = url(loc);
  }
  languages['x-default'] = url('en');
  return { canonical: url(current), languages };
}

export function homeAlternates(current: Locale) {
  return buildAlternates(current, () => '');
}

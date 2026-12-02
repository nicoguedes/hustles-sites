export const locales = ['en', 'pt-br', 'es', 'de', 'fr'] as const;
export type Locale = (typeof locales)[number];

export const localeConfig: Record<Locale, { lang: string; name: string; shortName: string }> = {
  en: { lang: 'en', name: 'English', shortName: 'EN' },
  'pt-br': { lang: 'pt-BR', name: 'Português', shortName: 'PT' },
  es: { lang: 'es', name: 'Español', shortName: 'ES' },
  de: { lang: 'de', name: 'Deutsch', shortName: 'DE' },
  fr: { lang: 'fr', name: 'Français', shortName: 'FR' },
};

export interface ToolDef {
  id: string;
  slugs: Record<Locale, string>;
  color: string;
  bgLight: string;
  bgDark: string;
}

export interface PageDef {
  id: string;
  slugs: Record<Locale, string>;
}

export const pages: PageDef[] = [
  {
    id: 'about',
    slugs: {
      en: 'about',
      'pt-br': 'sobre',
      es: 'acerca-de',
      de: 'ueber-uns',
      fr: 'a-propos',
    },
  },
  {
    id: 'privacy',
    slugs: {
      en: 'privacy-policy',
      'pt-br': 'politica-de-privacidade',
      es: 'politica-de-privacidad',
      de: 'datenschutzerklaerung',
      fr: 'politique-de-confidentialite',
    },
  },
  {
    id: 'terms',
    slugs: {
      en: 'terms-of-use',
      'pt-br': 'termos-de-uso',
      es: 'terminos-de-uso',
      de: 'nutzungsbedingungen',
      fr: 'conditions-utilisation',
    },
  },
];

export function findPageBySlug(locale: Locale, slug: string) {
  return pages.find((p) => p.slugs[locale] === slug);
}

export const tools: ToolDef[] = [
  {
    id: 'compress-pdf',
    slugs: {
      en: 'compress-pdf',
      'pt-br': 'comprimir-pdf',
      es: 'comprimir-pdf',
      de: 'pdf-komprimieren',
      fr: 'compresser-pdf',
    },
    color: 'from-brand-500 to-red-500',
    bgLight: 'bg-brand-50',
    bgDark: 'dark:bg-brand-950/20',
  },
  {
    id: 'merge-pdf',
    slugs: {
      en: 'merge-pdf',
      'pt-br': 'unir-pdf',
      es: 'unir-pdf',
      de: 'pdf-zusammenfuegen',
      fr: 'fusionner-pdf',
    },
    color: 'from-purple-500 to-pink-500',
    bgLight: 'bg-purple-50',
    bgDark: 'dark:bg-purple-950/20',
  },
  {
    id: 'compress-image',
    slugs: {
      en: 'compress-image',
      'pt-br': 'comprimir-imagem',
      es: 'comprimir-imagen',
      de: 'bild-komprimieren',
      fr: 'compresser-image',
    },
    color: 'from-green-500 to-teal-500',
    bgLight: 'bg-green-50',
    bgDark: 'dark:bg-green-950/20',
  },
  {
    id: 'resize-image',
    slugs: {
      en: 'resize-image',
      'pt-br': 'redimensionar-imagem',
      es: 'redimensionar-imagen',
      de: 'bild-skalieren',
      fr: 'redimensionner-image',
    },
    color: 'from-blue-500 to-cyan-500',
    bgLight: 'bg-blue-50',
    bgDark: 'dark:bg-blue-950/20',
  },
  {
    id: 'convert-image',
    slugs: {
      en: 'convert-image',
      'pt-br': 'converter-imagem',
      es: 'convertir-imagen',
      de: 'bild-konvertieren',
      fr: 'convertir-image',
    },
    color: 'from-amber-500 to-orange-500',
    bgLight: 'bg-amber-50',
    bgDark: 'dark:bg-amber-950/20',
  },
  {
    id: 'split-pdf',
    slugs: {
      en: 'split-pdf',
      'pt-br': 'dividir-pdf',
      es: 'dividir-pdf',
      de: 'pdf-aufteilen',
      fr: 'diviser-pdf',
    },
    color: 'from-indigo-500 to-violet-500',
    bgLight: 'bg-indigo-50',
    bgDark: 'dark:bg-indigo-950/20',
  },
  {
    id: 'rotate-pdf',
    slugs: {
      en: 'rotate-pdf',
      'pt-br': 'girar-pdf',
      es: 'rotar-pdf',
      de: 'pdf-drehen',
      fr: 'pivoter-pdf',
    },
    color: 'from-cyan-500 to-blue-500',
    bgLight: 'bg-cyan-50',
    bgDark: 'dark:bg-cyan-950/20',
  },
  {
    id: 'delete-pages',
    slugs: {
      en: 'delete-pages',
      'pt-br': 'excluir-paginas',
      es: 'eliminar-paginas',
      de: 'seiten-loeschen',
      fr: 'supprimer-pages',
    },
    color: 'from-red-500 to-rose-500',
    bgLight: 'bg-red-50',
    bgDark: 'dark:bg-red-950/20',
  },
  {
    id: 'organize-pdf',
    slugs: {
      en: 'organize-pdf',
      'pt-br': 'organizar-pdf',
      es: 'organizar-pdf',
      de: 'pdf-organisieren',
      fr: 'organiser-pdf',
    },
    color: 'from-teal-500 to-emerald-500',
    bgLight: 'bg-teal-50',
    bgDark: 'dark:bg-teal-950/20',
  },
  {
    id: 'watermark-pdf',
    slugs: {
      en: 'watermark-pdf',
      'pt-br': 'marca-dagua-pdf',
      es: 'marca-de-agua-pdf',
      de: 'pdf-wasserzeichen',
      fr: 'filigrane-pdf',
    },
    color: 'from-sky-500 to-blue-500',
    bgLight: 'bg-sky-50',
    bgDark: 'dark:bg-sky-950/20',
  },
  {
    id: 'crop-pdf',
    slugs: {
      en: 'crop-pdf',
      'pt-br': 'cortar-pdf',
      es: 'recortar-pdf',
      de: 'pdf-zuschneiden',
      fr: 'rogner-pdf',
    },
    color: 'from-lime-500 to-green-500',
    bgLight: 'bg-lime-50',
    bgDark: 'dark:bg-lime-950/20',
  },
  {
    id: 'sign-pdf',
    slugs: {
      en: 'sign-pdf',
      'pt-br': 'assinar-pdf',
      es: 'firmar-pdf',
      de: 'pdf-unterschreiben',
      fr: 'signer-pdf',
    },
    color: 'from-violet-500 to-purple-500',
    bgLight: 'bg-violet-50',
    bgDark: 'dark:bg-violet-950/20',
  },
  {
    id: 'pdf-to-images',
    slugs: {
      en: 'pdf-to-images',
      'pt-br': 'pdf-para-imagens',
      es: 'pdf-a-imagenes',
      de: 'pdf-zu-bildern',
      fr: 'pdf-en-images',
    },
    color: 'from-orange-500 to-yellow-500',
    bgLight: 'bg-orange-50',
    bgDark: 'dark:bg-orange-950/20',
  },
  {
    id: 'images-to-pdf',
    slugs: {
      en: 'images-to-pdf',
      'pt-br': 'imagens-para-pdf',
      es: 'imagenes-a-pdf',
      de: 'bilder-zu-pdf',
      fr: 'images-en-pdf',
    },
    color: 'from-fuchsia-500 to-pink-500',
    bgLight: 'bg-fuchsia-50',
    bgDark: 'dark:bg-fuchsia-950/20',
  },
  {
    id: 'protect-pdf',
    slugs: {
      en: 'protect-pdf',
      'pt-br': 'proteger-pdf',
      es: 'proteger-pdf',
      de: 'pdf-schuetzen',
      fr: 'proteger-pdf',
    },
    color: 'from-yellow-500 to-amber-500',
    bgLight: 'bg-yellow-50',
    bgDark: 'dark:bg-yellow-950/20',
  },
];

export function findToolBySlug(locale: Locale, slug: string) {
  return tools.find((t) => t.slugs[locale] === slug);
}

export function getAllStaticParams() {
  const params: { locale: string; slug: string }[] = [];
  for (const tool of tools) {
    for (const locale of locales) {
      params.push({ locale, slug: tool.slugs[locale] });
    }
  }
  for (const page of pages) {
    for (const locale of locales) {
      params.push({ locale, slug: page.slugs[locale] });
    }
  }
  return params;
}

export const BASE_URL = 'https://slimpdf.org';

/**
 * The root `/` is the canonical English homepage (it is the page that ranks).
 * `/en` renders the same content and canonicalizes to `/`.
 */
export function localeHomeUrl(locale: Locale): string {
  return locale === 'en' ? BASE_URL : `${BASE_URL}/${locale}`;
}

/** hreflang map for the homepage, including x-default. */
export function homeLanguageAlternates(): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const loc of locales) languages[localeConfig[loc].lang] = localeHomeUrl(loc);
  languages['x-default'] = BASE_URL;
  return languages;
}

/** hreflang map for a localized tool/page, including x-default (English). */
export function slugLanguageAlternates(slugs: Record<Locale, string>): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const loc of locales) languages[localeConfig[loc].lang] = `${BASE_URL}/${loc}/${slugs[loc]}`;
  languages['x-default'] = `${BASE_URL}/en/${slugs.en}`;
  return languages;
}

/** Open Graph locale (language_TERRITORY). */
export const ogLocale: Record<Locale, string> = {
  en: 'en_US',
  'pt-br': 'pt_BR',
  es: 'es_ES',
  de: 'de_DE',
  fr: 'fr_FR',
};

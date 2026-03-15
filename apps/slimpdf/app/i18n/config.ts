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

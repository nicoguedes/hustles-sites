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
    id: 'privacy',
    slugs: { en: 'privacy', 'pt-br': 'privacidade', es: 'privacidad', de: 'datenschutz', fr: 'confidentialite' },
  },
  {
    id: 'terms',
    slugs: { en: 'terms', 'pt-br': 'termos', es: 'terminos', de: 'nutzungsbedingungen', fr: 'conditions' },
  },
  {
    id: 'about',
    slugs: { en: 'about', 'pt-br': 'sobre', es: 'acerca', de: 'ueber-uns', fr: 'a-propos' },
  },
];

export function findPageBySlug(locale: Locale, slug: string) {
  return pages.find((p) => p.slugs[locale] === slug);
}

export function getAllPageStaticParams() {
  const params: { locale: string; slug: string }[] = [];
  for (const page of pages) {
    for (const locale of locales) {
      params.push({ locale, slug: page.slugs[locale] });
    }
  }
  return params;
}

export const tools: ToolDef[] = [
  {
    id: 'compress',
    slugs: { en: 'compress', 'pt-br': 'comprimir', es: 'comprimir', de: 'komprimieren', fr: 'compresser' },
    color: 'from-brand-500 to-violet-500',
    bgLight: 'bg-brand-50',
    bgDark: 'dark:bg-brand-950/20',
  },
  {
    id: 'convert',
    slugs: { en: 'convert', 'pt-br': 'converter', es: 'convertir', de: 'konvertieren', fr: 'convertir' },
    color: 'from-violet-500 to-purple-500',
    bgLight: 'bg-violet-50',
    bgDark: 'dark:bg-violet-950/20',
  },
  {
    id: 'merge',
    slugs: { en: 'merge', 'pt-br': 'unir', es: 'unir', de: 'zusammenfuegen', fr: 'fusionner' },
    color: 'from-purple-500 to-pink-500',
    bgLight: 'bg-purple-50',
    bgDark: 'dark:bg-purple-950/20',
  },
  {
    id: 'trim',
    slugs: { en: 'trim', 'pt-br': 'cortar', es: 'cortar', de: 'schneiden', fr: 'couper' },
    color: 'from-pink-500 to-rose-500',
    bgLight: 'bg-pink-50',
    bgDark: 'dark:bg-pink-950/20',
  },
  {
    id: 'resize',
    slugs: { en: 'resize', 'pt-br': 'redimensionar', es: 'redimensionar', de: 'skalieren', fr: 'redimensionner' },
    color: 'from-blue-500 to-cyan-500',
    bgLight: 'bg-blue-50',
    bgDark: 'dark:bg-blue-950/20',
  },
  {
    id: 'crop',
    slugs: { en: 'crop', 'pt-br': 'recortar', es: 'recortar', de: 'zuschneiden', fr: 'recadrer' },
    color: 'from-green-500 to-emerald-500',
    bgLight: 'bg-green-50',
    bgDark: 'dark:bg-green-950/20',
  },
  {
    id: 'speed',
    slugs: { en: 'speed', 'pt-br': 'velocidade', es: 'velocidad', de: 'geschwindigkeit', fr: 'vitesse' },
    color: 'from-amber-500 to-orange-500',
    bgLight: 'bg-amber-50',
    bgDark: 'dark:bg-amber-950/20',
  },
  {
    id: 'rotate',
    slugs: { en: 'rotate', 'pt-br': 'girar', es: 'girar', de: 'drehen', fr: 'pivoter' },
    color: 'from-teal-500 to-green-500',
    bgLight: 'bg-teal-50',
    bgDark: 'dark:bg-teal-950/20',
  },
  {
    id: 'video-to-gif',
    slugs: { en: 'video-to-gif', 'pt-br': 'video-para-gif', es: 'video-a-gif', de: 'video-zu-gif', fr: 'video-en-gif' },
    color: 'from-fuchsia-500 to-pink-500',
    bgLight: 'bg-fuchsia-50',
    bgDark: 'dark:bg-fuchsia-950/20',
  },
  {
    id: 'extract-audio',
    slugs: { en: 'extract-audio', 'pt-br': 'extrair-audio', es: 'extraer-audio', de: 'audio-extrahieren', fr: 'extraire-audio' },
    color: 'from-indigo-500 to-blue-500',
    bgLight: 'bg-indigo-50',
    bgDark: 'dark:bg-indigo-950/20',
  },
  {
    id: 'remove-audio',
    slugs: { en: 'remove-audio', 'pt-br': 'remover-audio', es: 'quitar-audio', de: 'audio-entfernen', fr: 'supprimer-audio' },
    color: 'from-red-500 to-rose-500',
    bgLight: 'bg-red-50',
    bgDark: 'dark:bg-red-950/20',
  },
  {
    id: 'add-music',
    slugs: { en: 'add-music', 'pt-br': 'adicionar-musica', es: 'agregar-musica', de: 'musik-hinzufuegen', fr: 'ajouter-musique' },
    color: 'from-emerald-500 to-teal-500',
    bgLight: 'bg-emerald-50',
    bgDark: 'dark:bg-emerald-950/20',
  },
  {
    id: 'filters',
    slugs: { en: 'filters', 'pt-br': 'filtros', es: 'filtros', de: 'filter', fr: 'filtres' },
    color: 'from-rose-500 to-violet-500',
    bgLight: 'bg-rose-50',
    bgDark: 'dark:bg-rose-950/20',
  },
  {
    id: 'video-to-mp3',
    slugs: { en: 'video-to-mp3', 'pt-br': 'video-para-mp3', es: 'video-a-mp3', de: 'video-zu-mp3', fr: 'video-en-mp3' },
    color: 'from-sky-500 to-indigo-500',
    bgLight: 'bg-sky-50',
    bgDark: 'dark:bg-sky-950/20',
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

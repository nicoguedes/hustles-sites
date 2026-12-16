import type { Locale } from '../config';
import type { ToolEditorial } from '../dictionaries';
import en from './en';
import ptBr from './pt-br';
import es from './es';
import de from './de';
import fr from './fr';

/**
 * Editorial SEO content (400–800+ words + FAQ) per tool, per locale.
 * Tools whose editorial already lives inline in dictionaries.ts take precedence.
 */
export const editorialByLocale: Record<Locale, Record<string, ToolEditorial>> = {
  en,
  'pt-br': ptBr,
  es,
  de,
  fr,
};

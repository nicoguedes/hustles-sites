import type { Locale } from './config';

/** Small shared UI strings that previously were hard-coded in English. */
export const ui: Record<
  Locale,
  {
    privacyNote: string;
    bottomRight: string;
    bottomCenter: string;
    bottomLeft: string;
    small: string;
    medium: string;
    large: string;
  }
> = {
  en: {
    privacyNote: 'Files are processed locally and never uploaded',
    bottomRight: 'Bottom right',
    bottomCenter: 'Bottom center',
    bottomLeft: 'Bottom left',
    small: 'Small',
    medium: 'Medium',
    large: 'Large',
  },
  'pt-br': {
    privacyNote: 'Os arquivos são processados localmente e nunca enviados',
    bottomRight: 'Inferior direito',
    bottomCenter: 'Inferior central',
    bottomLeft: 'Inferior esquerdo',
    small: 'Pequeno',
    medium: 'Médio',
    large: 'Grande',
  },
  es: {
    privacyNote: 'Los archivos se procesan localmente y nunca se suben',
    bottomRight: 'Inferior derecha',
    bottomCenter: 'Inferior centro',
    bottomLeft: 'Inferior izquierda',
    small: 'Pequeño',
    medium: 'Mediano',
    large: 'Grande',
  },
  de: {
    privacyNote: 'Dateien werden lokal verarbeitet und niemals hochgeladen',
    bottomRight: 'Unten rechts',
    bottomCenter: 'Unten mittig',
    bottomLeft: 'Unten links',
    small: 'Klein',
    medium: 'Mittel',
    large: 'Groß',
  },
  fr: {
    privacyNote: 'Les fichiers sont traités localement et ne sont jamais envoyés',
    bottomRight: 'En bas à droite',
    bottomCenter: 'En bas au centre',
    bottomLeft: 'En bas à gauche',
    small: 'Petit',
    medium: 'Moyen',
    large: 'Grand',
  },
};

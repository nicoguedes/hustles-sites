export const locales = ['en', 'pt-br', 'es', 'de', 'fr'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'en';

export const localeConfig: Record<
  Locale,
  {
    lang: string;
    name: string;
    shortName: string;
    currency: string;
    currencyLocale: string;
    ogLocale: string;
    siteName: string;
    heroGradient: string;
    accentColor: string;
  }
> = {
  en: {
    lang: 'en',
    name: 'English',
    shortName: 'EN',
    currency: 'USD',
    currencyLocale: 'en-US',
    ogLocale: 'en_US',
    siteName: 'CalcFree',
    heroGradient: 'from-primary-600 via-primary-700 to-indigo-800',
    accentColor: 'primary',
  },
  'pt-br': {
    lang: 'pt-BR',
    name: 'Português',
    shortName: 'PT',
    currency: 'BRL',
    currencyLocale: 'pt-BR',
    ogLocale: 'pt_BR',
    siteName: 'CalcFree Brasil',
    heroGradient: 'from-emerald-600 via-teal-700 to-teal-800',
    accentColor: 'emerald',
  },
  es: {
    lang: 'es',
    name: 'Español',
    shortName: 'ES',
    currency: 'EUR',
    currencyLocale: 'es-ES',
    ogLocale: 'es_ES',
    siteName: 'CalcFree España',
    heroGradient: 'from-primary-600 via-primary-700 to-indigo-800',
    accentColor: 'primary',
  },
  de: {
    lang: 'de',
    name: 'Deutsch',
    shortName: 'DE',
    currency: 'EUR',
    currencyLocale: 'de-DE',
    ogLocale: 'de_DE',
    siteName: 'CalcFree Deutschland',
    heroGradient: 'from-emerald-600 via-teal-700 to-teal-800',
    accentColor: 'emerald',
  },
  fr: {
    lang: 'fr',
    name: 'Français',
    shortName: 'FR',
    currency: 'EUR',
    currencyLocale: 'fr-FR',
    ogLocale: 'fr_FR',
    siteName: 'CalcFree France',
    heroGradient: 'from-emerald-600 via-teal-700 to-teal-800',
    accentColor: 'emerald',
  },
};

export interface ToolDef {
  id: string;
  component: string;
  locales: Locale[];
  slugs: Partial<Record<Locale, string>>;
}

export const tools: ToolDef[] = [
  {
    id: 'compound-interest',
    component: 'CompoundInterest',
    locales: ['en', 'es', 'de', 'fr'],
    slugs: {
      en: 'compound-interest',
      es: 'interes-compuesto',
      de: 'zinseszins',
      fr: 'interet-compose',
    },
  },
  {
    id: 'loan',
    component: 'Loan',
    locales: ['en', 'es', 'de', 'fr'],
    slugs: {
      en: 'loan',
      es: 'prestamo',
      de: 'kredit',
      fr: 'pret',
    },
  },
  {
    id: 'percentage',
    component: 'Percentage',
    locales: ['en', 'es', 'de', 'fr'],
    slugs: {
      en: 'percentage',
      es: 'porcentaje',
      de: 'prozent',
      fr: 'pourcentage',
    },
  },
  {
    id: 'salary',
    component: 'Salary',
    locales: ['en', 'es', 'de', 'fr'],
    slugs: {
      en: 'salary',
      es: 'salario',
      de: 'gehalt',
      fr: 'salaire',
    },
  },
  {
    id: 'bmi',
    component: 'BMI',
    locales: ['en', 'es', 'de', 'fr'],
    slugs: {
      en: 'bmi',
      es: 'imc',
      de: 'bmi',
      fr: 'imc',
    },
  },
  {
    id: 'mortgage',
    component: 'Mortgage',
    locales: ['es', 'de', 'fr'],
    slugs: {
      es: 'hipoteca',
      de: 'hypothek',
      fr: 'hypotheque',
    },
  },
  {
    id: 'inss',
    component: 'INSS',
    locales: ['pt-br'],
    slugs: { 'pt-br': 'inss' },
  },
  {
    id: 'imposto-de-renda',
    component: 'ImpostoDeRenda',
    locales: ['pt-br'],
    slugs: { 'pt-br': 'imposto-de-renda' },
  },
  {
    id: 'rescisao',
    component: 'Rescisao',
    locales: ['pt-br'],
    slugs: { 'pt-br': 'rescisao' },
  },
  {
    id: 'fgts',
    component: 'FGTS',
    locales: ['pt-br'],
    slugs: { 'pt-br': 'fgts' },
  },
  {
    id: 'juros-compostos',
    component: 'JurosCompostos',
    locales: ['pt-br'],
    slugs: { 'pt-br': 'juros-compostos' },
  },
  {
    id: 'financiamento',
    component: 'Financiamento',
    locales: ['pt-br'],
    slugs: { 'pt-br': 'financiamento' },
  },
  {
    id: 'age-calculator',
    component: 'AgeCalculator',
    locales: ['en', 'pt-br', 'es', 'de', 'fr'],
    slugs: {
      en: 'age-calculator',
      'pt-br': 'calculadora-de-idade',
      es: 'calculadora-de-edad',
      de: 'altersrechner',
      fr: 'calculateur-age',
    },
  },
  {
    id: 'date-difference',
    component: 'DateDifference',
    locales: ['en', 'pt-br', 'es', 'de', 'fr'],
    slugs: {
      en: 'date-difference',
      'pt-br': 'diferenca-entre-datas',
      es: 'diferencia-entre-fechas',
      de: 'datumsunterschied',
      fr: 'difference-entre-dates',
    },
  },
  {
    id: 'tip-calculator',
    component: 'TipCalculator',
    locales: ['en', 'pt-br', 'es', 'de', 'fr'],
    slugs: {
      en: 'tip-calculator',
      'pt-br': 'calculadora-de-gorjeta',
      es: 'calculadora-de-propina',
      de: 'trinkgeldrechner',
      fr: 'calculateur-pourboire',
    },
  },
  {
    id: 'discount-calculator',
    component: 'DiscountCalculator',
    locales: ['en', 'pt-br', 'es', 'de', 'fr'],
    slugs: {
      en: 'discount-calculator',
      'pt-br': 'calculadora-de-desconto',
      es: 'calculadora-de-descuento',
      de: 'rabattrechner',
      fr: 'calculateur-remise',
    },
  },
  {
    id: 'unit-converter',
    component: 'UnitConverter',
    locales: ['en', 'pt-br', 'es', 'de', 'fr'],
    slugs: {
      en: 'unit-converter',
      'pt-br': 'conversor-de-unidades',
      es: 'conversor-de-unidades',
      de: 'einheitenumrechner',
      fr: 'convertisseur-unites',
    },
  },
  {
    id: 'fuel-cost',
    component: 'FuelCost',
    locales: ['en', 'pt-br', 'es', 'de', 'fr'],
    slugs: {
      en: 'fuel-cost-calculator',
      'pt-br': 'calculadora-de-combustivel',
      es: 'calculadora-de-combustible',
      de: 'kraftstoffkostenrechner',
      fr: 'calculateur-carburant',
    },
  },
  {
    id: 'currency-converter',
    component: 'CurrencyConverter',
    locales: ['en', 'pt-br', 'es', 'de', 'fr'],
    slugs: {
      en: 'currency-converter',
      'pt-br': 'conversor-de-moedas',
      es: 'conversor-de-monedas',
      de: 'waehrungsrechner',
      fr: 'convertisseur-devises',
    },
  },
  {
    id: 'timezone-converter',
    component: 'TimezoneConverter',
    locales: ['en', 'pt-br', 'es', 'de', 'fr'],
    slugs: {
      en: 'timezone-converter',
      'pt-br': 'conversor-de-fuso-horario',
      es: 'conversor-de-zona-horaria',
      de: 'zeitzonen-umrechner',
      fr: 'convertisseur-fuseau-horaire',
    },
  },
  {
    id: 'retirement-calculator',
    component: 'RetirementCalculator',
    locales: ['en', 'pt-br', 'es', 'de', 'fr'],
    slugs: {
      en: 'retirement-calculator',
      'pt-br': 'calculadora-de-aposentadoria',
      es: 'calculadora-de-jubilacion',
      de: 'rentenrechner',
      fr: 'calculateur-retraite',
    },
  },
  {
    id: 'calorie-calculator',
    component: 'CalorieCalculator',
    locales: ['en', 'pt-br', 'es', 'de', 'fr'],
    slugs: {
      en: 'calorie-calculator',
      'pt-br': 'calculadora-de-calorias',
      es: 'calculadora-de-calorias',
      de: 'kalorienrechner',
      fr: 'calculateur-calories',
    },
  },
];

export function findToolBySlug(
  locale: Locale,
  slug: string
): ToolDef | undefined {
  return tools.find(
    (t) => t.slugs[locale] === slug && t.locales.includes(locale)
  );
}

export function getToolsForLocale(locale: Locale): ToolDef[] {
  return tools.filter((t) => t.locales.includes(locale));
}

export function getAllStaticParams(): { locale: string; slug: string }[] {
  const params: { locale: string; slug: string }[] = [];
  for (const tool of tools) {
    for (const locale of tool.locales) {
      const slug = tool.slugs[locale];
      if (slug) params.push({ locale, slug });
    }
  }
  return params;
}

export function getAlternateUrls(
  toolId: string
): Record<string, string> {
  const tool = tools.find((t) => t.id === toolId);
  if (!tool) return {};

  const urls: Record<string, string> = {};
  for (const locale of tool.locales) {
    const slug = tool.slugs[locale];
    if (slug) {
      const langKey = localeConfig[locale].lang;
      urls[langKey] = `https://calcfree.org/${locale}/${slug}`;
    }
  }
  // x-default: English version when available, otherwise the tool's first locale.
  const defaultLocale = tool.locales.includes('en') ? 'en' : tool.locales[0];
  const defaultSlug = tool.slugs[defaultLocale];
  if (defaultSlug) urls['x-default'] = `https://calcfree.org/${defaultLocale}/${defaultSlug}`;
  return urls;
}

export function getHomeAlternateUrls(): Record<string, string> {
  const urls: Record<string, string> = {};
  for (const locale of locales) {
    const langKey = localeConfig[locale].lang;
    urls[langKey] = `https://calcfree.org/${locale}`;
  }
  // Root "/" renders the English homepage and is the language-neutral entry point.
  urls['x-default'] = 'https://calcfree.org';
  return urls;
}

/** hreflang alternates for locale-wide static pages (about, privacy, terms). */
export function getPageAlternateUrls(page: string): Record<string, string> {
  const urls: Record<string, string> = {};
  for (const locale of locales) {
    urls[localeConfig[locale].lang] = `https://calcfree.org/${locale}/${page}`;
  }
  urls['x-default'] = `https://calcfree.org/en/${page}`;
  return urls;
}

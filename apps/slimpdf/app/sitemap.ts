import { MetadataRoute } from 'next';
import { locales, tools, pages } from './i18n/config';

const BASE_URL = 'https://slimpdf.org';

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  // Root homepage
  entries.push({
    url: BASE_URL,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 1,
  });

  // Locale homepages (/en is a duplicate of / and canonicalizes to it, so it is omitted)
  for (const locale of locales) {
    if (locale === 'en') continue;
    entries.push({
      url: `${BASE_URL}/${locale}`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    });
  }

  // Tool pages per locale
  for (const tool of tools) {
    for (const locale of locales) {
      entries.push({
        url: `${BASE_URL}/${locale}/${tool.slugs[locale]}`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: locale === 'en' ? 0.9 : 0.8,
      });
    }
  }

  // Policy/About pages per locale
  for (const page of pages) {
    for (const locale of locales) {
      entries.push({
        url: `${BASE_URL}/${locale}/${page.slugs[locale]}`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.5,
      });
    }
  }

  return entries;
}

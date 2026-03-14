import { MetadataRoute } from 'next';
import { locales, tools } from './i18n/config';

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

  // Locale homepages
  for (const locale of locales) {
    entries.push({
      url: `${BASE_URL}/${locale}`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: locale === 'en' ? 1 : 0.9,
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

  return entries;
}

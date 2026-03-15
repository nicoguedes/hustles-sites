import { MetadataRoute } from 'next';
import { locales, tools, pages } from './i18n/config';

const BASE_URL = 'https://vidtweak.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  entries.push({
    url: BASE_URL,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 1,
  });

  for (const locale of locales) {
    entries.push({
      url: `${BASE_URL}/${locale}`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: locale === 'en' ? 1 : 0.9,
    });
  }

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

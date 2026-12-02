import { MetadataRoute } from 'next';
import { locales, tools, getAlternateUrls, getHomeAlternateUrls, getPageAlternateUrls } from './i18n/config';

const BASE_URL = 'https://calcfree.org';

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  // Root (English homepage)
  entries.push({
    url: BASE_URL,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 1,
    alternates: { languages: getHomeAlternateUrls() },
  });

  // Locale homepages
  for (const locale of locales) {
    entries.push({
      url: `${BASE_URL}/${locale}`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
      alternates: { languages: getHomeAlternateUrls() },
    });
  }

  // Policy/info pages
  const staticPages = ['about', 'privacy', 'terms'];
  for (const locale of locales) {
    for (const page of staticPages) {
      entries.push({
        url: `${BASE_URL}/${locale}/${page}`,
        lastModified: new Date(),
        changeFrequency: 'yearly',
        priority: 0.3,
        alternates: { languages: getPageAlternateUrls(page) },
      });
    }
  }

  // All tool pages
  for (const tool of tools) {
    for (const locale of tool.locales) {
      const slug = tool.slugs[locale];
      if (slug) {
        entries.push({
          url: `${BASE_URL}/${locale}/${slug}`,
          lastModified: new Date(),
          changeFrequency: 'monthly',
          priority: 0.8,
          alternates: { languages: getAlternateUrls(tool.id) },
        });
      }
    }
  }

  return entries;
}

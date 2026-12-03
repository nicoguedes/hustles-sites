import type { MetadataRoute } from 'next';
import { blogPosts } from './data/blog-posts';
import fuelData from './data/fuel-prices.json';
import { STATE_UFS, ufSlug } from './data/fuel';

// Datas reais de alteração de conteúdo — não usar new Date() (mudaria a cada build
// e ensina o Google a ignorar o lastmod). Atualize ao editar a página de verdade.
const CONTENT_UPDATED = '2026-12-03';
const POLICIES_UPDATED = '2026-03-01';
// As calculadoras mostram o preço médio ANP, então mudam quando os dados mudam.
const FUEL_UPDATED = fuelData.lastCollection ?? CONTENT_UPDATED;

const latest = (...dates: string[]) => dates.sort().at(-1)!;

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://custokm.com.br';

  const blogEntries: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.updated ?? post.date),
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  const lastPost = blogPosts.map((p) => p.updated ?? p.date).sort().at(-1) ?? CONTENT_UPDATED;

  return [
    {
      url: baseUrl,
      lastModified: new Date(latest(CONTENT_UPDATED, FUEL_UPDATED)),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseUrl}/calculadoras/vale-a-pena-corrida`,
      lastModified: new Date(latest(CONTENT_UPDATED, FUEL_UPDATED)),
      changeFrequency: 'monthly',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/calculadoras/custo-km`,
      lastModified: new Date(latest(CONTENT_UPDATED, FUEL_UPDATED)),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/simulador-preco-corrida-uber-99`,
      lastModified: new Date(CONTENT_UPDATED),
      changeFrequency: 'monthly',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/diario`,
      lastModified: new Date(CONTENT_UPDATED),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/preco-combustivel`,
      lastModified: new Date(latest(CONTENT_UPDATED, FUEL_UPDATED)),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    ...STATE_UFS.map((uf) => ({
      url: `${baseUrl}/preco-combustivel/${ufSlug(uf)}`,
      lastModified: new Date(latest(CONTENT_UPDATED, FUEL_UPDATED)),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(lastPost),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    ...blogEntries,
    {
      url: `${baseUrl}/sobre`,
      lastModified: new Date(POLICIES_UPDATED),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/privacidade`,
      lastModified: new Date(POLICIES_UPDATED),
      changeFrequency: 'yearly',
      priority: 0.2,
    },
    {
      url: `${baseUrl}/termos`,
      lastModified: new Date(POLICIES_UPDATED),
      changeFrequency: 'yearly',
      priority: 0.2,
    },
  ];
}

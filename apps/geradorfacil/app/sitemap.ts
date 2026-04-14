import type { MetadataRoute } from 'next';
import { allTools } from './tools-config';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://geradorfacil.com';

  const toolEntries: MetadataRoute.Sitemap = allTools.map((tool) => ({
    url: `${baseUrl}${tool.href}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: tool.badge ? 0.9 : 0.8,
  }));

  const certidaoSubtypes: MetadataRoute.Sitemap = [
    'certidao-nascimento',
    'certidao-casamento',
    'certidao-obito',
  ].map((slug) => ({
    url: `${baseUrl}/geradores/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  }));

  const hubs: MetadataRoute.Sitemap = [
    '/geradores',
    '/validadores',
    '/calculadoras',
    '/ferramentas',
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.6,
  }));

  const guideIndex: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/guia`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.6,
    },
  ];

  const guides: MetadataRoute.Sitemap = [
    '/guia/como-gerar-cpf-valido',
    '/guia/matricula-de-certidao-explicada',
    '/guia/o-que-e-renavam',
    '/guia/como-calcular-juros-compostos',
    '/guia/o-que-e-imc-como-calcular',
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.5,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    ...hubs,
    ...toolEntries,
    ...certidaoSubtypes,
    ...guideIndex,
    ...guides,
    {
      url: `${baseUrl}/sobre`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/privacidade`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/termos`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];
}

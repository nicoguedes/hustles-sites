import type { Metadata } from 'next';

export const SITE_URL = 'https://docsmei.com';
export const SITE_NAME = 'DocsMEI';
export const OG_IMAGE = {
  url: `${SITE_URL}/og-image.png`,
  width: 1200,
  height: 630,
  alt: 'DocsMEI - Documentos profissionais grátis para MEI e autônomos',
};

/**
 * Metadados completos por página. No Next.js, `openGraph` e `twitter` definidos numa rota
 * substituem (não mesclam) os do layout raiz; por isso cada página precisa repetir
 * siteName, locale, type e imagem.
 */
export function pageMetadata({
  path,
  title,
  description,
  keywords,
  ogTitle,
}: {
  path: string;
  title: string;
  description: string;
  keywords?: string[];
  ogTitle?: string;
}): Metadata {
  const url = `${SITE_URL}${path === '/' ? '' : path}`;
  const t = ogTitle ?? title;
  return {
    title,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      locale: 'pt_BR',
      siteName: SITE_NAME,
      url,
      title: t,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: t,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

export function webAppJsonLd({ name, path, description }: { name: string; path: string; description: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name,
    url: `${SITE_URL}${path}`,
    description,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    browserRequirements: 'Requer JavaScript',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' },
    inLanguage: 'pt-BR',
    publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
  };
}

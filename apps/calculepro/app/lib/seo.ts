import type { Metadata } from 'next';

export const SITE_URL = 'https://calculepro.com.br';
const OG_IMAGE = { url: `${SITE_URL}/og-image.jpg`, width: 1200, height: 630, alt: 'CalculePro - Calculadoras Online Gratuitas' };

/**
 * Metadata completa por página: canonical, Open Graph (com locale, siteName e imagem,
 * que o Next NÃO herda do layout raiz quando a página define openGraph) e Twitter.
 */
export function pageMetadata(opts: {
  path: string;
  title: string;
  description: string;
  keywords?: string[];
  ogTitle?: string;
  ogDescription?: string;
}): Metadata {
  const url = opts.path === '/' ? SITE_URL : `${SITE_URL}${opts.path}`;
  const ogTitle = opts.ogTitle ?? opts.title;
  const ogDescription = opts.ogDescription ?? opts.description;
  return {
    title: opts.title,
    description: opts.description,
    keywords: opts.keywords,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      locale: 'pt_BR',
      siteName: 'CalculePro',
      url,
      title: ogTitle,
      description: ogDescription,
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle,
      description: ogDescription,
      images: [OG_IMAGE.url],
    },
  };
}

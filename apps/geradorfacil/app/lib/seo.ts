// Defaults de Open Graph/Twitter. No Next.js, um `openGraph` definido numa rota substitui
// por completo o do layout raiz (não há merge), então cada página perdia og:image,
// og:type, og:locale e og:site_name — e herdava twitter:title/description da home.
export const OG_IMAGE = {
  url: 'https://geradorfacil.com/og-image.jpg',
  width: 1200,
  height: 630,
  alt: 'GeradorFacil - Ferramentas Online Gratuitas',
};

export const OG_DEFAULTS = {
  type: 'website' as const,
  locale: 'pt_BR',
  siteName: 'GeradorFacil',
  images: [OG_IMAGE],
};

export function twitterCard(title: string, description: string) {
  return {
    card: 'summary_large_image' as const,
    title,
    description,
    images: [OG_IMAGE.url],
  };
}

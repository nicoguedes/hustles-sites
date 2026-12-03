import type { MetadataRoute } from 'next';

// PWA: instalado no celular, abre direto no Diário do Motorista.
export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/diario',
    name: 'CustoKm — Diário do Motorista',
    short_name: 'CustoKm',
    description: 'Diário do motorista de aplicativo: faturamento, lucro e metas da semana. Calculadora de corrida e custo por km.',
    start_url: '/diario?origem=app',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#030712',
    theme_color: '#030712',
    lang: 'pt-BR',
    categories: ['finance', 'productivity', 'utilities'],
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
    shortcuts: [
      { name: 'Anotar o dia', url: '/diario?origem=atalho', icons: [{ src: '/icon-192.png', sizes: '192x192' }] },
      { name: 'Vale a pena a corrida?', url: '/calculadoras/vale-a-pena-corrida?origem=atalho', icons: [{ src: '/icon-192.png', sizes: '192x192' }] },
    ],
  };
}

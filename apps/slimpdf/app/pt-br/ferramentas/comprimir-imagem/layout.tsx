import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Comprimir Imagem — Reduza o Tamanho das Suas Imagens Grátis',
  description:
    'Comprima imagens JPEG, PNG e WebP online grátis. Reduza o tamanho da imagem preservando a qualidade visual. 100% privado.',
  keywords: ['comprimir imagem', 'reduzir tamanho imagem', 'compactar imagem', 'comprimir foto', 'diminuir imagem'],
  alternates: {
    canonical: 'https://slimpdf.org/pt-br/ferramentas/comprimir-imagem',
    languages: {
      en: 'https://slimpdf.org/tools/compress-image',
      'pt-BR': 'https://slimpdf.org/pt-br/ferramentas/comprimir-imagem',
      es: 'https://slimpdf.org/es/herramientas/comprimir-imagen',
      de: 'https://slimpdf.org/de/werkzeuge/bild-komprimieren',
      fr: 'https://slimpdf.org/fr/outils/compresser-image',
    },
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

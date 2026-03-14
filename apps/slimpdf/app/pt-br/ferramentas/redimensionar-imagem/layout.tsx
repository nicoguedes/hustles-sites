import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Redimensionar Imagem — Mude o Tamanho das Suas Imagens Grátis',
  description:
    'Redimensione imagens para dimensões exatas online grátis. Modelos para redes sociais inclusos. 100% privado.',
  keywords: ['redimensionar imagem', 'mudar tamanho imagem', 'alterar tamanho imagem', 'resize imagem', 'redimensionar foto'],
  alternates: {
    canonical: 'https://slimpdf.org/pt-br/ferramentas/redimensionar-imagem',
    languages: {
      en: 'https://slimpdf.org/tools/resize-image',
      'pt-BR': 'https://slimpdf.org/pt-br/ferramentas/redimensionar-imagem',
      es: 'https://slimpdf.org/es/herramientas/redimensionar-imagen',
      de: 'https://slimpdf.org/de/werkzeuge/bild-groesse-aendern',
      fr: 'https://slimpdf.org/fr/outils/redimensionner-image',
    },
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Converter Imagem — Converta Formatos de Imagem Grátis',
  description:
    'Converta imagens entre formatos JPEG, PNG, WebP e BMP online grátis. 100% privado — seus arquivos nunca saem do navegador.',
  keywords: ['converter imagem', 'png para jpg', 'webp para png', 'converter formato imagem', 'jpg para png'],
  alternates: {
    canonical: 'https://slimpdf.org/pt-br/ferramentas/converter-imagem',
    languages: {
      en: 'https://slimpdf.org/tools/convert-image',
      'pt-BR': 'https://slimpdf.org/pt-br/ferramentas/converter-imagem',
      es: 'https://slimpdf.org/es/herramientas/convertir-imagen',
      de: 'https://slimpdf.org/de/werkzeuge/bild-konvertieren',
      fr: 'https://slimpdf.org/fr/outils/convertir-image',
    },
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

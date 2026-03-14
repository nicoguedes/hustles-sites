import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Resize Image Online — Free Image Resizer',
  description:
    'Resize images to exact dimensions online for free. Includes presets for Instagram, Twitter, Facebook, and LinkedIn. No upload needed.',
  keywords: ['resize image', 'image resizer online', 'resize photo', 'image dimensions', 'social media image size'],
  openGraph: {
    title: 'Resize Image Online — Free Image Resizer',
    description: 'Resize images with social media presets. Free, private, no upload needed.',
    url: 'https://slimpdf.org/tools/resize-image',
  },
  alternates: {
    languages: {
      'en': 'https://slimpdf.org/tools/resize-image',
      'es': 'https://slimpdf.org/es/herramientas/redimensionar-imagen',
      'de': 'https://slimpdf.org/de/werkzeuge/bild-skalieren',
      'fr': 'https://slimpdf.org/fr/outils/redimensionner-image',
    },
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

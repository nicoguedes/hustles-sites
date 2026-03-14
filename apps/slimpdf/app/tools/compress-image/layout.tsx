import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Compress Images Online — Free Image Compressor',
  description:
    'Compress JPEG, PNG, and WebP images online for free. Reduce image file size without losing quality. Batch compression supported.',
  keywords: ['compress image', 'image compressor', 'reduce image size', 'compress jpeg', 'compress png', 'image optimizer'],
  openGraph: {
    title: 'Compress Images Online — Free Image Compressor',
    description: 'Reduce image file size without losing quality. Free, private, batch compression.',
    url: 'https://slimpdf.org/tools/compress-image',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

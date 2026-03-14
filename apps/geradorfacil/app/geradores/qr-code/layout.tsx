import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Gerador de QR Code Online Gratis',
  description:
    'Crie QR Codes personalizados gratuitamente. Escolha cores, tamanho e baixe em PNG. Gerador de QR Code online rapido e facil.',
  keywords: [
    'gerador de qr code',
    'criar qr code gratis',
    'qr code online',
    'gerar qr code',
    'qr code personalizado',
    'qr code png',
  ],
  openGraph: {
    title: 'Gerador de QR Code Online Gratis',
    description: 'Crie QR Codes personalizados gratuitamente.',
    url: 'https://geradorfacil.com/geradores/qr-code',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

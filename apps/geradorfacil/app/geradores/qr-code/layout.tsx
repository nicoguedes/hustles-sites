import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Gerador de QR Code Online Grátis - Personalizado e Download PNG | GeradorFacil',
  description:
    'Crie QR Codes personalizados com cores e tamanho ajustáveis. Baixe em PNG, sem cadastro, processamento 100% local no navegador.',
  keywords: [
    'gerador de qr code',
    'criar qr code grátis',
    'qr code online',
    'gerar qr code',
    'qr code personalizado',
    'qr code png',
    'download qr code',
  ],
  alternates: {
    canonical: 'https://geradorfacil.com/geradores/qr-code',
  },
  openGraph: {
    title: 'Gerador de QR Code Online Grátis - Personalizado e Download PNG',
    description: 'Crie QR Codes personalizados e baixe em PNG. Gratuito, sem cadastro, 100% local.',
    url: 'https://geradorfacil.com/geradores/qr-code',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

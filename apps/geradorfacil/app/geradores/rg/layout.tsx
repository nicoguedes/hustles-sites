import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Gerador de RG Online Grátis - Números Válidos para Testes | GeradorFacil',
  description:
    'Gere RGs válidos no padrão SSP-SP com dígito verificador módulo 11. Ideal para QA e testes de software, sem cadastro, processamento 100% local.',
  keywords: [
    'gerador de rg',
    'gerar rg válido',
    'rg para teste',
    'rg online',
    'gerador de rg grátis',
    'rg válido para teste',
    'registro geral gerador',
    'rg ssp-sp',
  ],
  alternates: {
    canonical: 'https://geradorfacil.com/geradores/rg',
  },
  openGraph: {
    title: 'Gerador de RG Online Grátis - Números Válidos para Testes',
    description: 'Gere RGs válidos com dígito verificador módulo 11. Gratuito, sem cadastro, 100% local.',
    url: 'https://geradorfacil.com/geradores/rg',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Gerador de UUID v4 Online Grátis - IDs Únicos para Devs | GeradorFacil',
  description:
    'Gere UUIDs v4 aleatórios criptograficamente seguros (RFC 4122). Ideal para bancos de dados e APIs, sem cadastro, 100% local no navegador.',
  keywords: [
    'gerador de uuid',
    'gerar uuid online',
    'uuid v4',
    'uuid aleatório',
    'gerador de uuid grátis',
    'uuid generator',
    'identificador único',
    'rfc 4122',
  ],
  alternates: {
    canonical: 'https://geradorfacil.com/geradores/uuid',
  },
  openGraph: {
    title: 'Gerador de UUID v4 Online Grátis - IDs Únicos para Devs',
    description: 'Gere UUIDs v4 conforme RFC 4122. Gratuito, sem cadastro, 100% local.',
    url: 'https://geradorfacil.com/geradores/uuid',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

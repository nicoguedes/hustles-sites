import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Gerador de UUID v4 Online Grátis',
  description:
    'Gere UUIDs v4 aleatórios online gratuitamente. Gerador de UUID rápido e seguro para desenvolvimento de software, bancos de dados e APIs.',
  keywords: [
    'gerador de uuid',
    'gerar uuid online',
    'uuid v4',
    'uuid aleatório',
    'gerador de uuid grátis',
    'uuid generator',
    'identificador único',
  ],
  openGraph: {
    title: 'Gerador de UUID v4 Online Grátis',
    description: 'Gere UUIDs v4 aleatórios online gratuitamente.',
    url: 'https://geradorfacil.com/geradores/uuid',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

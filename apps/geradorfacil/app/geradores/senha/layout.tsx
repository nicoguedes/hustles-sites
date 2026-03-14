import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Gerador de Senha Forte e Segura Online',
  description:
    'Gere senhas fortes e seguras online gratuitamente. Escolha o tamanho, tipos de caracteres e veja a força da sua senha.',
  keywords: [
    'gerador de senha',
    'gerar senha segura',
    'senha forte',
    'gerador de senha online',
    'criar senha segura',
    'senha aleatória',
  ],
  openGraph: {
    title: 'Gerador de Senha Forte e Segura Online',
    description: 'Crie senhas fortes e seguras com opções de personalização.',
    url: 'https://geradorfacil.com/geradores/senha',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

import type { Metadata } from 'next';
import { OG_DEFAULTS, twitterCard } from '../../lib/seo';

export const metadata: Metadata = {
  title: 'Gerador de Certidão de Nascimento Online Grátis - Padrão CNJ | GeradorFacil',
  description:
    'Gere matrículas de certidão de nascimento (Livro A) no padrão CNJ de 32 dígitos. Sem cadastro, processamento 100% local no navegador.',
  keywords: [
    'gerador de certidão de nascimento',
    'gerar certidão de nascimento',
    'certidão de nascimento para teste',
    'matrícula de certidão de nascimento',
    'gerador certidão nascimento válida',
    'número de certidão de nascimento',
    'gerador de matrícula CNJ',
    'matrícula certidão de nascimento livro a',
  ],
  alternates: {
    canonical: 'https://geradorfacil.com/geradores/certidao-nascimento',
  },
  openGraph: {
    ...OG_DEFAULTS,
    title: 'Gerador de Certidão de Nascimento Online Grátis - Padrão CNJ',
    description:
      'Gere matrículas de certidão de nascimento padrão CNJ. Gratuito, sem cadastro, 100% local.',
    url: 'https://geradorfacil.com/geradores/certidao-nascimento',
  },
  twitter: twitterCard(
    'Gerador de Certidão de Nascimento Online Grátis - Padrão CNJ',
    'Gere matrículas de certidão de nascimento padrão CNJ. Gratuito, sem cadastro, 100% local.'
  ),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

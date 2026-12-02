import type { Metadata } from 'next';
import { OG_DEFAULTS, twitterCard } from '../../lib/seo';

export const metadata: Metadata = {
  title: 'Gerador de Certidão de Óbito Online Grátis - Padrão CNJ | GeradorFacil',
  description:
    'Gere matrículas de certidão de óbito (Livro C) no padrão CNJ de 32 dígitos. Sem cadastro, processamento 100% local no navegador.',
  keywords: [
    'gerador de certidão de óbito',
    'gerar certidão de óbito',
    'certidão de óbito para teste',
    'matrícula de certidão de óbito',
    'gerador certidão óbito válida',
    'número de certidão de óbito',
    'gerador de matrícula CNJ óbito',
    'matrícula certidão de óbito livro c',
  ],
  alternates: {
    canonical: 'https://geradorfacil.com/geradores/certidao-obito',
  },
  openGraph: {
    ...OG_DEFAULTS,
    title: 'Gerador de Certidão de Óbito Online Grátis - Padrão CNJ',
    description:
      'Gere matrículas de certidão de óbito padrão CNJ. Gratuito, sem cadastro, 100% local.',
    url: 'https://geradorfacil.com/geradores/certidao-obito',
  },
  twitter: twitterCard(
    'Gerador de Certidão de Óbito Online Grátis - Padrão CNJ',
    'Gere matrículas de certidão de óbito padrão CNJ. Gratuito, sem cadastro, 100% local.'
  ),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

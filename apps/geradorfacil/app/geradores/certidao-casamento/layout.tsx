import type { Metadata } from 'next';
import { OG_DEFAULTS, twitterCard } from '../../lib/seo';

export const metadata: Metadata = {
  title: 'Gerador de Certidão de Casamento Online Grátis - Padrão CNJ | GeradorFacil',
  description:
    'Gere matrículas de certidão de casamento (Livro B) no padrão CNJ de 32 dígitos. Sem cadastro, processamento 100% local no navegador.',
  keywords: [
    'gerador de certidão de casamento',
    'gerar certidão de casamento',
    'certidão de casamento para teste',
    'matrícula de certidão de casamento',
    'gerador certidão casamento válida',
    'número de certidão de casamento',
    'gerador de matrícula CNJ casamento',
    'matrícula certidão de casamento livro b',
  ],
  alternates: {
    canonical: 'https://geradorfacil.com/geradores/certidao-casamento',
  },
  openGraph: {
    ...OG_DEFAULTS,
    title: 'Gerador de Certidão de Casamento Online Grátis - Padrão CNJ',
    description:
      'Gere matrículas de certidão de casamento padrão CNJ. Gratuito, sem cadastro, 100% local.',
    url: 'https://geradorfacil.com/geradores/certidao-casamento',
  },
  twitter: twitterCard(
    'Gerador de Certidão de Casamento Online Grátis - Padrão CNJ',
    'Gere matrículas de certidão de casamento padrão CNJ. Gratuito, sem cadastro, 100% local.'
  ),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

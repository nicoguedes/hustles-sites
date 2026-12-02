import type { Metadata } from 'next';
import { OG_DEFAULTS, twitterCard } from '../../lib/seo';

export const metadata: Metadata = {
  title: 'Gerador de Certidão Online Grátis - Matrícula CNJ Válida | GeradorFacil',
  description:
    'Gere matrículas de certidão de nascimento, casamento e óbito no padrão CNJ de 32 dígitos. Sem cadastro, processamento 100% local no navegador.',
  keywords: [
    'gerador de certidão',
    'gerar certidão de nascimento',
    'certidão para teste',
    'gerador de certidão de casamento',
    'gerador de certidão de óbito',
    'matrícula de certidão',
    'padrão cnj',
    'provimento 3/2009',
  ],
  alternates: {
    canonical: 'https://geradorfacil.com/geradores/certidao',
  },
  openGraph: {
    ...OG_DEFAULTS,
    title: 'Gerador de Certidão Online Grátis - Matrícula CNJ Válida',
    description: 'Gere matrículas CNJ de 32 dígitos para certidões. Gratuito, sem cadastro, 100% local.',
    url: 'https://geradorfacil.com/geradores/certidao',
  },
  twitter: twitterCard(
    'Gerador de Certidão Online Grátis - Matrícula CNJ Válida',
    'Gere matrículas CNJ de 32 dígitos para certidões. Gratuito, sem cadastro, 100% local.'
  ),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

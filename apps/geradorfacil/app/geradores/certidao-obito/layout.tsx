import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Gerador de Certidão de Óbito Online Grátis - Padrão CNJ | GeradorFacil',
  description:
    'Gere matrículas de certidão de óbito (acervo 03) no padrão CNJ de 32 dígitos. Sem cadastro, processamento 100% local no navegador.',
  keywords: [
    'gerador de certidão de óbito',
    'gerar certidão de óbito',
    'certidão de óbito para teste',
    'matrícula de certidão de óbito',
    'gerador certidão óbito válida',
    'número de certidão de óbito',
    'gerador de matrícula CNJ óbito',
    'acervo 03',
  ],
  alternates: {
    canonical: 'https://geradorfacil.com/geradores/certidao-obito',
  },
  openGraph: {
    title: 'Gerador de Certidão de Óbito Online Grátis - Padrão CNJ',
    description:
      'Gere matrículas de certidão de óbito padrão CNJ. Gratuito, sem cadastro, 100% local.',
    url: 'https://geradorfacil.com/geradores/certidao-obito',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

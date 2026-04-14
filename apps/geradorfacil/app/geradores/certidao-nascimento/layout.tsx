import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Gerador de Certidão de Nascimento Online Grátis - Padrão CNJ | GeradorFacil',
  description:
    'Gere matrículas de certidão de nascimento (acervo 01) no padrão CNJ de 32 dígitos. Sem cadastro, processamento 100% local no navegador.',
  keywords: [
    'gerador de certidão de nascimento',
    'gerar certidão de nascimento',
    'certidão de nascimento para teste',
    'matrícula de certidão de nascimento',
    'gerador certidão nascimento válida',
    'número de certidão de nascimento',
    'gerador de matrícula CNJ',
    'acervo 01',
  ],
  alternates: {
    canonical: 'https://geradorfacil.com/geradores/certidao-nascimento',
  },
  openGraph: {
    title: 'Gerador de Certidão de Nascimento Online Grátis - Padrão CNJ',
    description:
      'Gere matrículas de certidão de nascimento padrão CNJ. Gratuito, sem cadastro, 100% local.',
    url: 'https://geradorfacil.com/geradores/certidao-nascimento',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

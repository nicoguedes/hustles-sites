import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Gerador de Certidão (Nascimento, Casamento, Óbito) Online Grátis',
  description:
    'Gere números de matrícula de certidão de nascimento, casamento ou óbito válidos para testes e desenvolvimento. Gerador online, gratuito e rápido.',
  keywords: [
    'gerador de certidão',
    'gerar certidão de nascimento',
    'certidão para teste',
    'gerador de certidão de casamento',
    'gerador de certidão de óbito',
    'matrícula de certidão',
    'gerador de certidão grátis',
    'número de certidão para teste',
  ],
  openGraph: {
    title: 'Gerador de Certidão (Nascimento, Casamento, Óbito) Online Grátis',
    description: 'Gere números de matrícula de certidão válidos para testes e desenvolvimento.',
    url: 'https://geradorfacil.com/geradores/certidao',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

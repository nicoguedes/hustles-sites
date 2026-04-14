import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Gerador de CEP Online Grátis - Códigos Postais Válidos | GeradorFacil',
  description:
    'Gere CEPs válidos pelo padrão dos Correios com identificação de região. Ideal para QA e testes de software, sem cadastro, processamento 100% local.',
  keywords: [
    'gerador de cep',
    'gerar cep válido',
    'cep para teste',
    'cep online',
    'gerador de cep grátis',
    'código postal brasileiro',
    'cep correios',
    'cep por região',
  ],
  alternates: {
    canonical: 'https://geradorfacil.com/geradores/cep',
  },
  openGraph: {
    title: 'Gerador de CEP Online Grátis - Códigos Postais Válidos',
    description: 'Gere CEPs válidos no padrão dos Correios. Gratuito, sem cadastro, 100% local.',
    url: 'https://geradorfacil.com/geradores/cep',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

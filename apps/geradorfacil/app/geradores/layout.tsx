import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Geradores de Documentos Online Grátis - CPF, CNPJ, RG, CNH | GeradorFacil',
  description:
    'Acesse todos os geradores de documentos brasileiros: CPF, CNPJ, RG, CNH, RENAVAM, certidões e mais. Gratuito, sem cadastro, processamento 100% local.',
  keywords: [
    'geradores de documentos',
    'gerador de cpf',
    'gerador de cnpj',
    'gerador de rg',
    'gerador de cnh',
    'gerador de certidão',
    'gerador de renavam',
    'documentos para teste',
  ],
  alternates: {
    canonical: 'https://geradorfacil.com/geradores',
  },
  openGraph: {
    title: 'Geradores de Documentos Online Grátis - CPF, CNPJ, RG, CNH',
    description:
      'Geradores de CPF, CNPJ, RG, CNH, RENAVAM, certidões e muito mais. Gratuito, sem cadastro.',
    url: 'https://geradorfacil.com/geradores',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

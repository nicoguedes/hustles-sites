import type { Metadata } from 'next';
import { OG_DEFAULTS, twitterCard } from '../lib/seo';

export const metadata: Metadata = {
  // absolute: evita que o template do layout raiz duplique o "| GeradorFacil"
  title: { absolute: 'Geradores de Documentos Online Grátis - CPF, CNPJ, RG, CNH | GeradorFacil' },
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
    ...OG_DEFAULTS,
    title: 'Geradores de Documentos Online Grátis - CPF, CNPJ, RG, CNH',
    description:
      'Geradores de CPF, CNPJ, RG, CNH, RENAVAM, certidões e muito mais. Gratuito, sem cadastro.',
    url: 'https://geradorfacil.com/geradores',
  },
  twitter: twitterCard(
    'Geradores de Documentos Online Grátis - CPF, CNPJ, RG, CNH',
    'Geradores de CPF, CNPJ, RG, CNH, RENAVAM, certidões e muito mais. Gratuito, sem cadastro.'
  ),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

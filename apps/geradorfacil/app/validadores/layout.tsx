import type { Metadata } from 'next';
import { OG_DEFAULTS, twitterCard } from '../lib/seo';

export const metadata: Metadata = {
  // absolute: evita que o template do layout raiz duplique o "| GeradorFacil"
  title: { absolute: 'Validadores Online Grátis - CPF, CNPJ e Documentos | GeradorFacil' },
  description:
    'Valide CPF, CNPJ e outros documentos brasileiros pelo algoritmo módulo 11 da Receita Federal. Sem cadastro, processamento 100% local no navegador.',
  keywords: [
    'validadores online',
    'validador de cpf',
    'validador de cnpj',
    'verificar documento válido',
    'algoritmo módulo 11',
    'validação de documentos',
  ],
  alternates: {
    canonical: 'https://geradorfacil.com/validadores',
  },
  openGraph: {
    ...OG_DEFAULTS,
    title: 'Validadores Online Grátis - CPF, CNPJ e Documentos',
    description:
      'Valide CPF e CNPJ pelo módulo 11. Gratuito, sem cadastro, processamento 100% local.',
    url: 'https://geradorfacil.com/validadores',
  },
  twitter: twitterCard(
    'Validadores Online Grátis - CPF, CNPJ e Documentos',
    'Valide CPF e CNPJ pelo módulo 11. Gratuito, sem cadastro, processamento 100% local.'
  ),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

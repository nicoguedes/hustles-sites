import type { Metadata } from 'next';
import { OG_DEFAULTS, twitterCard } from '../../lib/seo';

export const metadata: Metadata = {
  title: 'Gerador de Conta Bancária Online Grátis - Padrão FEBRABAN | GeradorFacil',
  description:
    'Gere agência e conta válidas para Banco do Brasil, Bradesco, Itaú, Caixa e Santander no padrão FEBRABAN. Sem cadastro, processamento 100% local.',
  keywords: [
    'gerador de conta bancária',
    'gerar conta bancária válida',
    'conta bancária para teste',
    'gerador agência conta',
    'dados bancários fictícios',
    'gerador conta grátis',
    'padrão febraban',
    'bb itaú bradesco caixa',
  ],
  alternates: {
    canonical: 'https://geradorfacil.com/geradores/conta-bancaria',
  },
  openGraph: {
    ...OG_DEFAULTS,
    title: 'Gerador de Conta Bancária Online Grátis - Padrão FEBRABAN',
    description: 'Gere agência e conta para os principais bancos no padrão FEBRABAN. Gratuito, sem cadastro, 100% local.',
    url: 'https://geradorfacil.com/geradores/conta-bancaria',
  },
  twitter: twitterCard(
    'Gerador de Conta Bancária Online Grátis - Padrão FEBRABAN',
    'Gere agência e conta para os principais bancos no padrão FEBRABAN. Gratuito, sem cadastro, 100% local.'
  ),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

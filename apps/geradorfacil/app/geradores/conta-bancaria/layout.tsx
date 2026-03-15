import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Gerador de Conta Bancária Válida Online Grátis',
  description:
    'Gere números de conta bancária válidos para testes e desenvolvimento. Banco do Brasil, Bradesco, Itaú, Caixa e Santander. Gerador online e gratuito.',
  keywords: [
    'gerador de conta bancária',
    'gerar conta bancária válida',
    'conta bancária para teste',
    'gerador agência conta',
    'dados bancários fictícios',
    'gerador conta grátis',
    'conta bancária falsa para teste',
  ],
  openGraph: {
    title: 'Gerador de Conta Bancária Válida Online Grátis',
    description: 'Gere números de conta bancária válidos para testes e desenvolvimento.',
    url: 'https://geradorfacil.com/geradores/conta-bancaria',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

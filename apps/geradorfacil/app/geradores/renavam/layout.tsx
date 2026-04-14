import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Gerador de RENAVAM Online Grátis - Números Válidos para Testes | GeradorFacil',
  description:
    'Gere números de RENAVAM de 11 dígitos válidos pelo algoritmo módulo 11 do Denatran. Sem cadastro, processamento 100% local no navegador.',
  keywords: [
    'gerador de renavam',
    'gerar renavam válido',
    'renavam para teste',
    'renavam online',
    'gerador de renavam grátis',
    'renavam válido para teste',
    'registro de veículo gerador',
    'denatran',
  ],
  alternates: {
    canonical: 'https://geradorfacil.com/geradores/renavam',
  },
  openGraph: {
    title: 'Gerador de RENAVAM Online Grátis - Números Válidos para Testes',
    description: 'Gere RENAVAMs válidos pelo módulo 11 do Denatran. Gratuito, sem cadastro, 100% local.',
    url: 'https://geradorfacil.com/geradores/renavam',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

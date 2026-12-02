import type { Metadata } from 'next';
import { OG_DEFAULTS, twitterCard } from '../../lib/seo';

export const metadata: Metadata = {
  title: 'Validador de CNPJ Online Grátis - Verificação Módulo 11 | GeradorFacil',
  description:
    'Valide CNPJs em tempo real pelo algoritmo módulo 11 da Receita Federal. Sem cadastro, processamento 100% local no navegador, 100% grátis.',
  keywords: [
    'validador de cnpj',
    'validar cnpj online',
    'verificar cnpj válido',
    'cnpj é válido',
    'checar cnpj',
    'validação de cnpj',
    'algoritmo módulo 11',
    'cnpj válido ou inválido',
  ],
  alternates: {
    canonical: 'https://geradorfacil.com/validadores/cnpj',
  },
  openGraph: {
    ...OG_DEFAULTS,
    title: 'Validador de CNPJ Online Grátis - Verificação Módulo 11',
    description: 'Valide CNPJs em tempo real pelo módulo 11. Gratuito, sem cadastro, 100% local.',
    url: 'https://geradorfacil.com/validadores/cnpj',
  },
  twitter: twitterCard(
    'Validador de CNPJ Online Grátis - Verificação Módulo 11',
    'Valide CNPJs em tempo real pelo módulo 11. Gratuito, sem cadastro, 100% local.'
  ),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

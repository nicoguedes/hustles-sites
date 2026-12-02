import type { Metadata } from 'next';
import { OG_DEFAULTS, twitterCard } from '../../lib/seo';

export const metadata: Metadata = {
  title: 'Validador de CPF Online Grátis - Verificação Módulo 11 | GeradorFacil',
  description:
    'Valide CPFs em tempo real pelo algoritmo módulo 11 da Receita Federal. Sem cadastro, processamento 100% local no navegador, 100% grátis.',
  keywords: [
    'validador de cpf',
    'validar cpf online',
    'verificar cpf válido',
    'cpf é válido',
    'checar cpf',
    'validação de cpf',
    'algoritmo módulo 11',
    'cpf válido ou inválido',
  ],
  alternates: {
    canonical: 'https://geradorfacil.com/validadores/cpf',
  },
  openGraph: {
    ...OG_DEFAULTS,
    title: 'Validador de CPF Online Grátis - Verificação Módulo 11',
    description: 'Valide CPFs em tempo real pelo módulo 11. Gratuito, sem cadastro, 100% local.',
    url: 'https://geradorfacil.com/validadores/cpf',
  },
  twitter: twitterCard(
    'Validador de CPF Online Grátis - Verificação Módulo 11',
    'Valide CPFs em tempo real pelo módulo 11. Gratuito, sem cadastro, 100% local.'
  ),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

import type { Metadata } from 'next';
import { OG_DEFAULTS, twitterCard } from '../../lib/seo';

export const metadata: Metadata = {
  title: 'Como Gerar um CPF Válido - Algoritmo Módulo 11 Explicado | GeradorFacil',
  description:
    'Aprenda como funciona o algoritmo módulo 11 do CPF da Receita Federal. Exemplo numérico passo a passo, usos legais e o que diz o Código Penal.',
  keywords: [
    'como gerar cpf válido',
    'algoritmo módulo 11',
    'cálculo dígito verificador cpf',
    'cpf para teste',
    'gerador de cpf',
    'estrutura do cpf',
  ],
  alternates: {
    canonical: 'https://geradorfacil.com/guia/como-gerar-cpf-valido',
  },
  openGraph: {
    ...OG_DEFAULTS,
    title: 'Como Gerar um CPF Válido - Algoritmo Módulo 11 Explicado',
    description:
      'Aprenda o algoritmo módulo 11 do CPF passo a passo, com exemplo numérico e usos legais.',
    url: 'https://geradorfacil.com/guia/como-gerar-cpf-valido',
    type: 'article',
  },
  twitter: twitterCard(
    'Como Gerar um CPF Válido - Algoritmo Módulo 11 Explicado',
    'Aprenda o algoritmo módulo 11 do CPF passo a passo, com exemplo numérico e usos legais.'
  ),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

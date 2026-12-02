import type { Metadata } from 'next';
import { OG_DEFAULTS, twitterCard } from '../../lib/seo';

export const metadata: Metadata = {
  title: 'Gerador de Cartão de Crédito Online Grátis - Algoritmo Luhn | GeradorFacil',
  description:
    'Gere números de cartão de crédito Visa, Mastercard e Amex válidos pelo algoritmo de Luhn. Sem cadastro, processamento 100% local no navegador.',
  keywords: [
    'gerador de cartão de crédito',
    'gerar cartão de crédito válido',
    'cartão de crédito para teste',
    'gerador visa mastercard',
    'cartão para teste online',
    'gerador cartão grátis',
    'algoritmo de luhn',
    'cartão amex teste',
  ],
  alternates: {
    canonical: 'https://geradorfacil.com/geradores/cartao-credito',
  },
  openGraph: {
    ...OG_DEFAULTS,
    title: 'Gerador de Cartão de Crédito Online Grátis - Algoritmo Luhn',
    description: 'Gere cartões Visa, Mastercard e Amex pelo algoritmo de Luhn. Gratuito, sem cadastro, 100% local.',
    url: 'https://geradorfacil.com/geradores/cartao-credito',
  },
  twitter: twitterCard(
    'Gerador de Cartão de Crédito Online Grátis - Algoritmo Luhn',
    'Gere cartões Visa, Mastercard e Amex pelo algoritmo de Luhn. Gratuito, sem cadastro, 100% local.'
  ),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

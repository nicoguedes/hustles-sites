import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Gerador de Cartão de Crédito Válido Online Grátis',
  description:
    'Gere números de cartão de crédito válidos para testes e desenvolvimento. Visa, Mastercard e Amex. Algoritmo de Luhn. Gerador online e gratuito.',
  keywords: [
    'gerador de cartão de crédito',
    'gerar cartão de crédito válido',
    'cartão de crédito para teste',
    'gerador visa mastercard',
    'número de cartão falso',
    'gerador cartão grátis',
    'algoritmo de luhn',
  ],
  openGraph: {
    title: 'Gerador de Cartão de Crédito Válido Online Grátis',
    description: 'Gere números de cartão de crédito válidos para testes e desenvolvimento.',
    url: 'https://geradorfacil.com/geradores/cartao-credito',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

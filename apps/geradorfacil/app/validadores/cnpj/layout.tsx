import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Validador de CNPJ Online Grátis',
  description:
    'Valide números de CNPJ em tempo real. Verifique se um CNPJ é matematicamente válido usando o algoritmo módulo 11. Validador online e gratuito.',
  keywords: [
    'validador de cnpj',
    'validar cnpj online',
    'verificar cnpj válido',
    'cnpj é válido',
    'checar cnpj',
    'validação de cnpj',
    'cnpj válido ou inválido',
  ],
  openGraph: {
    title: 'Validador de CNPJ Online Grátis',
    description: 'Valide números de CNPJ em tempo real com o algoritmo módulo 11.',
    url: 'https://geradorfacil.com/validadores/cnpj',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

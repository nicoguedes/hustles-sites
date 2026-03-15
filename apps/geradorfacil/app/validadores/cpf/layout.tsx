import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Validador de CPF Online Grátis',
  description:
    'Valide números de CPF em tempo real. Verifique se um CPF é matematicamente válido usando o algoritmo módulo 11. Validador online e gratuito.',
  keywords: [
    'validador de cpf',
    'validar cpf online',
    'verificar cpf válido',
    'cpf é válido',
    'checar cpf',
    'validação de cpf',
    'cpf válido ou inválido',
  ],
  openGraph: {
    title: 'Validador de CPF Online Grátis',
    description: 'Valide números de CPF em tempo real com o algoritmo módulo 11.',
    url: 'https://geradorfacil.com/validadores/cpf',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

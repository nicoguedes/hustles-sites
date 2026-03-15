import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Termos de Uso',
  description:
    'Termos de uso do CalculePro. Condições para utilização das calculadoras online gratuitas de salário, rescisão, férias, horas extras e porcentagem.',
  openGraph: {
    type: 'website',
    title: 'Termos de Uso — CalculePro',
    description:
      'Condições de uso das calculadoras gratuitas do CalculePro.',
    url: 'https://calculepro.com.br/termos',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

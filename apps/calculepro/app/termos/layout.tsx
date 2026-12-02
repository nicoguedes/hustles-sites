import type { Metadata } from 'next';
import { pageMetadata } from '@/app/lib/seo';

export const metadata: Metadata = pageMetadata({
  path: '/termos',
  title: 'Termos de Uso',
  description:
    'Termos de uso do CalculePro. Condições para utilização das calculadoras online gratuitas de salário, rescisão, férias, horas extras e porcentagem.',
  ogTitle: 'Termos de Uso — CalculePro',
  ogDescription: 'Condições de uso das calculadoras gratuitas do CalculePro.',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

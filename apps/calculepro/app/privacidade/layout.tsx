import type { Metadata } from 'next';
import { pageMetadata } from '@/app/lib/seo';

export const metadata: Metadata = pageMetadata({
  path: '/privacidade',
  title: 'Política de Privacidade',
  description:
    'Política de privacidade do CalculePro. Saiba como tratamos seus dados, quais cookies utilizamos e como funciona o processamento local das calculadoras.',
  ogTitle: 'Política de Privacidade — CalculePro',
  ogDescription: 'Saiba como o CalculePro trata seus dados e protege sua privacidade.',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

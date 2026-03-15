import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Política de Privacidade',
  description:
    'Política de privacidade do CalculePro. Saiba como tratamos seus dados, quais cookies utilizamos e como funciona o processamento local das calculadoras.',
  openGraph: {
    type: 'website',
    title: 'Política de Privacidade — CalculePro',
    description:
      'Saiba como o CalculePro trata seus dados e protege sua privacidade.',
    url: 'https://calculepro.com.br/privacidade',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

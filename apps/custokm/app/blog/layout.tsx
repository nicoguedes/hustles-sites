import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog — Dicas para Motoristas de App',
  description:
    'Dicas, tutoriais e análises para motoristas de Uber e 99. Aprenda a calcular custos, aumentar o lucro e tomar decisões melhores.',
  keywords: [
    'blog motorista uber',
    'dicas motorista app',
    'como ganhar mais uber',
    'custo uber',
    'lucro motorista aplicativo',
  ],
  alternates: { canonical: '/blog' },
  openGraph: {
    title: 'Blog CustoKm — Dicas para Motoristas de App',
    description:
      'Dicas, tutoriais e análises para motoristas de Uber e 99. Aprenda a calcular custos, aumentar o lucro e tomar decisões melhores.',
    url: 'https://custokm.com.br/blog',
  },
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

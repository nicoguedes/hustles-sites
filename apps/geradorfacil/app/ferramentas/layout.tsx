import type { Metadata } from 'next';
import { OG_DEFAULTS, twitterCard } from '../lib/seo';

export const metadata: Metadata = {
  // absolute: evita que o template do layout raiz duplique o "| GeradorFacil"
  title: { absolute: 'Ferramentas de Texto Online Grátis - Contador, Conversor | GeradorFacil' },
  description:
    'Ferramentas de texto online: contador de caracteres, conversor de maiúsculas, remover acentos, inverter, ordenar e mais. Sem cadastro, 100% local.',
  keywords: [
    'ferramentas de texto',
    'contador de caracteres',
    'conversor maiúsculas minúsculas',
    'remover acentos',
    'inverter texto',
    'ordem alfabética',
    'número por extenso',
  ],
  alternates: {
    canonical: 'https://geradorfacil.com/ferramentas',
  },
  openGraph: {
    ...OG_DEFAULTS,
    title: 'Ferramentas de Texto Online Grátis - Contador, Conversor',
    description:
      'Ferramentas de texto: contar, converter, ordenar, inverter. Gratuito, sem cadastro, 100% local.',
    url: 'https://geradorfacil.com/ferramentas',
  },
  twitter: twitterCard(
    'Ferramentas de Texto Online Grátis - Contador, Conversor',
    'Ferramentas de texto: contar, converter, ordenar, inverter. Gratuito, sem cadastro, 100% local.'
  ),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

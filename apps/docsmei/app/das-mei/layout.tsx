import type { Metadata } from 'next';
import { pageMetadata } from '../components/seo';
import { ANO_REFERENCIA, LIMITE_ANUAL_ATUAL, VALORES_DAS } from '../data/mei';

const brl = (v: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v).replace(/\s/g, ' ');

export const metadata: Metadata = pageMetadata({
  path: '/das-mei',
  title: `Calculadora DAS-MEI ${ANO_REFERENCIA} Grátis - Valor, Vencimentos e Limite`,
  ogTitle: `Calculadora DAS-MEI ${ANO_REFERENCIA} - Valor Mensal Atualizado`,
  description: `DAS-MEI ${ANO_REFERENCIA}: ${brl(VALORES_DAS.comercio.total)} (comércio), ${brl(VALORES_DAS.servicos.total)} (serviços) ou ${brl(VALORES_DAS.ambos.total)} (ambos). Veja os vencimentos e o limite de faturamento de ${brl(LIMITE_ANUAL_ATUAL)}.`,
  keywords: [
    `das mei ${ANO_REFERENCIA}`,
    'calculadora das mei',
    `valor das mei ${ANO_REFERENCIA}`,
    'das mei serviços',
    'das mei comércio',
    `limite faturamento mei ${ANO_REFERENCIA}`,
    'vencimento das mei',
    'novo limite mei 2027',
    'guia mei',
  ],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

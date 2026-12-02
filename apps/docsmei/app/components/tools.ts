import { ANO_REFERENCIA } from '../data/mei';

export type Tool = {
  id: string;
  href: string;
  title: string;
  shortTitle: string;
  description: string;
  category: 'orcamentos' | 'contratos' | 'declaracoes' | 'mei';
};

export const tools: Tool[] = [
  {
    id: 'orcamento',
    href: '/orcamento',
    title: 'Gerador de Orçamento',
    shortTitle: 'Orçamento',
    description: 'Crie orçamentos e propostas comerciais profissionais em PDF, prontos para enviar ao cliente.',
    category: 'orcamentos',
  },
  {
    id: 'contrato-prestacao-servicos',
    href: '/contrato-prestacao-servicos',
    title: 'Contrato de Prestação de Serviços',
    shortTitle: 'Contrato de Serviços',
    description: 'Modelo completo de contrato de prestação de serviços com cláusulas padrão para PJ e PF.',
    category: 'contratos',
  },
  {
    id: 'contrato-locacao-residencial',
    href: '/contrato-locacao-residencial',
    title: 'Contrato de Locação Residencial',
    shortTitle: 'Contrato de Locação',
    description: 'Contrato de aluguel residencial baseado na Lei do Inquilinato (Lei 8.245/91).',
    category: 'contratos',
  },
  {
    id: 'declaracao-residencia',
    href: '/declaracao-residencia',
    title: 'Declaração de Residência',
    shortTitle: 'Declaração de Residência',
    description: 'Gere uma declaração de residência em PDF para apresentar a órgãos públicos e instituições.',
    category: 'declaracoes',
  },
  {
    id: 'procuracao-simples',
    href: '/procuracao-simples',
    title: 'Procuração Simples',
    shortTitle: 'Procuração',
    description: 'Modelo de procuração particular para representação em atos administrativos e cotidianos.',
    category: 'declaracoes',
  },
  {
    id: 'das-mei',
    href: '/das-mei',
    title: `Calculadora DAS-MEI ${ANO_REFERENCIA}`,
    shortTitle: `DAS-MEI ${ANO_REFERENCIA}`,
    description: `Calcule o valor mensal do DAS-MEI ${ANO_REFERENCIA}, veja os vencimentos e acompanhe o limite anual de faturamento.`,
    category: 'mei',
  },
];

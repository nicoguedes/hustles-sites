export interface Tool {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  href: string;
  badge?: string;
}

export interface ToolCategory {
  id: string;
  title: string;
  icon: string; // emoji for simplicity in config, rendered as SVG in components
  tools: Tool[];
}

export const categories: ToolCategory[] = [
  {
    id: 'documentos',
    title: 'Geradores de Documentos',
    icon: 'doc',
    tools: [
      { id: 'cpf', title: 'Gerador de CPF', shortTitle: 'CPF', description: 'Gere números de CPF válidos para testes e desenvolvimento.', href: '/geradores/cpf', badge: 'Popular' },
      { id: 'cnpj', title: 'Gerador de CNPJ', shortTitle: 'CNPJ', description: 'Gere números de CNPJ válidos para testes e desenvolvimento.', href: '/geradores/cnpj', badge: 'Popular' },
      { id: 'rg', title: 'Gerador de RG', shortTitle: 'RG', description: 'Gere números de RG válidos para testes de software.', href: '/geradores/rg' },
      { id: 'cnh', title: 'Gerador de CNH', shortTitle: 'CNH', description: 'Gere números de CNH válidos para testes e desenvolvimento.', href: '/geradores/cnh' },
      { id: 'pis-pasep', title: 'Gerador de PIS/PASEP', shortTitle: 'PIS/PASEP', description: 'Gere números de PIS/PASEP válidos para testes.', href: '/geradores/pis-pasep' },
      { id: 'titulo-eleitor', title: 'Gerador de Título de Eleitor', shortTitle: 'Título Eleitor', description: 'Gere números de título de eleitor válidos.', href: '/geradores/titulo-eleitor' },
      { id: 'certidao', title: 'Gerador de Certidões', shortTitle: 'Certidões', description: 'Gere números de certidão de nascimento, casamento e óbito.', href: '/geradores/certidao' },
      { id: 'renavam', title: 'Gerador de RENAVAM', shortTitle: 'RENAVAM', description: 'Gere números de RENAVAM válidos para testes.', href: '/geradores/renavam' },
      { id: 'inscricao-estadual', title: 'Gerador de Inscrição Estadual', shortTitle: 'Insc. Estadual', description: 'Gere números de inscrição estadual por estado.', href: '/geradores/inscricao-estadual' },
      { id: 'cartao-credito', title: 'Gerador de Cartão de Crédito', shortTitle: 'Cartão Crédito', description: 'Gere números de cartão de crédito para testes.', href: '/geradores/cartao-credito' },
      { id: 'conta-bancaria', title: 'Gerador de Conta Bancária', shortTitle: 'Conta Bancária', description: 'Gere números de conta bancária para testes.', href: '/geradores/conta-bancaria' },
      { id: 'cep', title: 'Gerador de CEP', shortTitle: 'CEP', description: 'Gere números de CEP válidos para testes.', href: '/geradores/cep' },
      { id: 'recibo', title: 'Gerador de Recibo', shortTitle: 'Recibo', description: 'Crie recibos profissionais com valor por extenso e baixe em PDF.', href: '/geradores/recibo', badge: 'Novo' },
    ],
  },
  {
    id: 'validadores',
    title: 'Validadores',
    icon: 'check',
    tools: [
      { id: 'validar-cpf', title: 'Validador de CPF', shortTitle: 'Validar CPF', description: 'Verifique se um número de CPF é matematicamente válido.', href: '/validadores/cpf' },
      { id: 'validar-cnpj', title: 'Validador de CNPJ', shortTitle: 'Validar CNPJ', description: 'Verifique se um número de CNPJ é matematicamente válido.', href: '/validadores/cnpj' },
    ],
  },
  {
    id: 'geradores',
    title: 'Geradores Diversos',
    icon: 'gen',
    tools: [
      { id: 'senha', title: 'Gerador de Senha', shortTitle: 'Senha', description: 'Crie senhas fortes e seguras com personalização completa.', href: '/geradores/senha', badge: 'Popular' },
      { id: 'qr-code', title: 'Gerador de QR Code', shortTitle: 'QR Code', description: 'Crie QR Codes personalizados e baixe em PNG.', href: '/geradores/qr-code' },
      { id: 'uuid', title: 'Gerador de UUID', shortTitle: 'UUID', description: 'Gere UUIDs v4 aleatórios para desenvolvimento.', href: '/geradores/uuid' },
      { id: 'lorem-ipsum', title: 'Gerador de Texto', shortTitle: 'Texto', description: 'Gere texto placeholder (Lorem Ipsum) para projetos.', href: '/geradores/lorem-ipsum' },
      { id: 'nomes', title: 'Gerador de Nomes', shortTitle: 'Nomes', description: 'Gere nomes aleatórios brasileiros completos.', href: '/geradores/nomes' },
      { id: 'numeros', title: 'Gerador de Números', shortTitle: 'Números', description: 'Gere números aleatórios com intervalo personalizado.', href: '/geradores/numeros' },
      { id: 'sorteador', title: 'Sorteador de Números', shortTitle: 'Sorteador', description: 'Sorteie números aleatórios para rifas e sorteios.', href: '/ferramentas/sorteador' },
    ],
  },
  {
    id: 'texto',
    title: 'Ferramentas de Texto',
    icon: 'text',
    tools: [
      { id: 'contador-caracteres', title: 'Contador de Caracteres', shortTitle: 'Contador', description: 'Conte caracteres, palavras e parágrafos em tempo real.', href: '/ferramentas/contador-caracteres' },
      { id: 'maiusculas-minusculas', title: 'Maiúsculas e Minúsculas', shortTitle: 'Maiúsc./Minúsc.', description: 'Converta texto entre maiúsculas, minúsculas e outros formatos.', href: '/ferramentas/maiusculas-minusculas' },
      { id: 'remover-acentos', title: 'Remover Acentos', shortTitle: 'Rem. Acentos', description: 'Remova acentos e caracteres especiais de textos.', href: '/ferramentas/remover-acentos' },
      { id: 'inverter-texto', title: 'Inverter Texto', shortTitle: 'Inverter', description: 'Inverta a ordem dos caracteres ou palavras de um texto.', href: '/ferramentas/inverter-texto' },
      { id: 'numero-extenso', title: 'Número por Extenso', shortTitle: 'Núm. Extenso', description: 'Converta números em texto por extenso em português.', href: '/ferramentas/numero-extenso' },
      { id: 'ordem-alfabetica', title: 'Ordem Alfabética', shortTitle: 'Ord. Alfabética', description: 'Ordene listas de palavras ou frases em ordem alfabética.', href: '/ferramentas/ordem-alfabetica' },
    ],
  },
  {
    id: 'calculadoras',
    title: 'Calculadoras',
    icon: 'calc',
    tools: [
      { id: 'juros-compostos', title: 'Calculadora de Juros Compostos', shortTitle: 'Juros Compostos', description: 'Simule rendimentos com fórmula M = C(1+i)^t e aportes mensais.', href: '/calculadoras/juros-compostos', badge: 'Novo' },
      { id: 'imc', title: 'Calculadora de IMC', shortTitle: 'IMC', description: 'Calcule o IMC e veja a classificação oficial da OMS.', href: '/calculadoras/imc' },
      { id: 'pj-vs-clt', title: 'Calculadora PJ vs CLT', shortTitle: 'PJ vs CLT', description: 'Compare os regimes PJ e CLT e descubra qual compensa mais.', href: '/ferramentas/pj-vs-clt' },
    ],
  },
];

export const allTools = categories.flatMap((c) => c.tools);

export function findToolByHref(href: string): Tool | undefined {
  return allTools.find((t) => t.href === href);
}

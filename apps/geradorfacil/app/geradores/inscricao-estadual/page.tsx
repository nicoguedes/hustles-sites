'use client';

import { useState, useCallback, useEffect } from 'react';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { FaqList, type FaqLdItem } from '../../components/FaqList';
import { copyText } from '../../lib/clipboard';

const estados: Record<string, { nome: string; tamanho: number; formato: string }> = {
  SP: { nome: 'São Paulo', tamanho: 12, formato: 'XXX.XXX.XXX.XXX' },
  RJ: { nome: 'Rio de Janeiro', tamanho: 8, formato: 'XX.XXX.XX-X' },
  MG: { nome: 'Minas Gerais', tamanho: 13, formato: 'XXX.XXX.XXX/XXXX' },
  RS: { nome: 'Rio Grande do Sul', tamanho: 10, formato: 'XXX/XXXXXXX' },
  PR: { nome: 'Paraná', tamanho: 10, formato: 'XXXXXXXX-XX' },
  SC: { nome: 'Santa Catarina', tamanho: 9, formato: 'XXX.XXX.XXX' },
  BA: { nome: 'Bahia', tamanho: 9, formato: 'XXXXXX-XX' },
  PE: { nome: 'Pernambuco', tamanho: 14, formato: 'XX.X.XXX.XXXXXXX-X' },
  CE: { nome: 'Ceará', tamanho: 9, formato: 'XXXXXXXX-X' },
  GO: { nome: 'Goiás', tamanho: 9, formato: 'XX.XXX.XXX-X' },
  DF: { nome: 'Distrito Federal', tamanho: 13, formato: 'XXXXXXXXXXX-XX' },
  ES: { nome: 'Espírito Santo', tamanho: 9, formato: 'XXXXXXXXX' },
};

function generateIESP(formatted: boolean): string {
  // São Paulo: 12 dígitos, com 2 dígitos verificadores (posições 9 e 12)
  const digits: number[] = [];

  // 8 dígitos aleatórios
  for (let i = 0; i < 8; i++) {
    digits.push(Math.floor(Math.random() * 10));
  }

  // Primeiro dígito verificador (posição 9) - pesos: 1,3,4,5,6,7,8,10
  const weights1 = [1, 3, 4, 5, 6, 7, 8, 10];
  let sum = 0;
  for (let i = 0; i < 8; i++) {
    sum += digits[i] * weights1[i];
  }
  let check1 = sum % 11;
  if (check1 >= 10) check1 = 0;
  digits.push(check1);

  // 2 dígitos aleatórios (posições 10 e 11)
  digits.push(Math.floor(Math.random() * 10));
  digits.push(Math.floor(Math.random() * 10));

  // Segundo dígito verificador (posição 12) - pesos: 3,2,10,9,8,7,6,5,4,3,2
  const weights2 = [3, 2, 10, 9, 8, 7, 6, 5, 4, 3, 2];
  sum = 0;
  for (let i = 0; i < 11; i++) {
    sum += digits[i] * weights2[i];
  }
  let check2 = sum % 11;
  if (check2 >= 10) check2 = 0;
  digits.push(check2);

  const ie = digits.join('');

  if (formatted) {
    return `${ie.slice(0, 3)}.${ie.slice(3, 6)}.${ie.slice(6, 9)}.${ie.slice(9, 12)}`;
  }
  return ie;
}

function generateIEGeneric(estado: string, formatted: boolean): string {
  const config = estados[estado];
  if (!config || estado === 'SP') return generateIESP(formatted);

  // Para outros estados, gerar dígitos aleatórios no tamanho correto
  const digits: number[] = [];
  for (let i = 0; i < config.tamanho; i++) {
    digits.push(Math.floor(Math.random() * 10));
  }
  const ie = digits.join('');

  if (formatted) {
    // Formatar conforme o estado
    switch (estado) {
      case 'RJ': return `${ie.slice(0, 2)}.${ie.slice(2, 5)}.${ie.slice(5, 7)}-${ie.slice(7)}`;
      case 'MG': return `${ie.slice(0, 3)}.${ie.slice(3, 6)}.${ie.slice(6, 9)}/${ie.slice(9)}`;
      case 'RS': return `${ie.slice(0, 3)}/${ie.slice(3)}`;
      case 'PR': return `${ie.slice(0, 8)}-${ie.slice(8)}`;
      case 'SC': return `${ie.slice(0, 3)}.${ie.slice(3, 6)}.${ie.slice(6)}`;
      case 'BA': return `${ie.slice(0, 6)}-${ie.slice(6)}`;
      case 'PE': return `${ie.slice(0, 2)}.${ie.slice(2, 3)}.${ie.slice(3, 6)}.${ie.slice(6, 13)}-${ie.slice(13)}`;
      case 'CE': return `${ie.slice(0, 8)}-${ie.slice(8)}`;
      case 'GO': return `${ie.slice(0, 2)}.${ie.slice(2, 5)}.${ie.slice(5, 8)}-${ie.slice(8)}`;
      case 'DF': return `${ie.slice(0, 11)}-${ie.slice(11)}`;
      case 'ES': return ie;
      default: return ie;
    }
  }
  return ie;
}

// Perguntas do JSON-LD FAQPage — também exibidas na página via <FaqList />.
const FAQ_LD: FaqLdItem[] = [
    {
      '@type': 'Question',
      name: 'O que é a Inscrição Estadual?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A Inscrição Estadual (IE) é um cadastro obrigatório para empresas que realizam operações de circulação de mercadorias (ICMS). Cada estado brasileiro possui seu próprio formato e algoritmo de validação.',
      },
    },
    {
      '@type': 'Question',
      name: 'Por que cada estado tem um formato diferente?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Cada Secretaria da Fazenda estadual define seu próprio padrão de numeração. O formato de São Paulo possui 12 dígitos (XXX.XXX.XXX.XXX), enquanto outros estados possuem de 8 a 14 dígitos com diferentes regras de validação.',
      },
    },
    {
      '@type': 'Question',
      name: 'A Inscrição Estadual gerada é de uma empresa real?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Não. Os números são gerados aleatoriamente para fins de teste e desenvolvimento de software. Eles não correspondem a empresas reais cadastradas nas Secretarias da Fazenda estaduais.',
      },
    },
    {
      '@type': 'Question',
      name: 'Posso usar a IE gerada para fins comerciais?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Não. As Inscrições Estaduais geradas são exclusivamente para testes de software. O uso de dados fictícios em documentos fiscais é crime previsto em lei.',
      },
    },
];

export default function GeradorInscricaoEstadualPage() {
  const [estado, setEstado] = useState('SP');
  // Gerado só no cliente (após a montagem) para evitar divergência de hidratação
  const [results, setResults] = useState<string[]>([]);
  useEffect(() => {
    setResults([generateIESP(true)]);
  }, []);
  const [formatted, setFormatted] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);

  const generate = useCallback(() => {
    const items: string[] = [];
    for (let i = 0; i < quantity; i++) {
      items.push(generateIEGeneric(estado, formatted));
    }
    setResults(items);
    setCopiedIndex(null);
    setCopiedAll(false);
  }, [estado, formatted, quantity]);

  const copyToClipboard = useCallback(async (text: string, index: number) => {
    await copyText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 1500);
  }, []);

  const copyAll = useCallback(async () => {
    await copyText(results.join('\n'));
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 1500);
  }, [results]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Gerador de Inscrição Estadual - GeradorFacil',
            url: 'https://geradorfacil.com/geradores/inscricao-estadual',
            description: 'Gere números de Inscrição Estadual válidos para testes e desenvolvimento.',
            applicationCategory: 'UtilitiesApplication',
            operatingSystem: 'Web',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' },
            inLanguage: 'pt-BR',
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: FAQ_LD,
          }),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"Como gerar uma inscrição estadual válida","description":"Passo a passo para usar o Inscrição Estadual.","step":[{"@type":"HowToStep","position":1,"name":"Passo 1","text":"Selecione o estado (UF)"},{"@type":"HowToStep","position":2,"name":"Passo 2","text":"Escolha a quantidade desejada"},{"@type":"HowToStep","position":3,"name":"Passo 3","text":"Clique em \"Gerar Inscrição Estadual\""},{"@type":"HowToStep","position":4,"name":"Passo 4","text":"Copie a inscrição gerada"}]}),
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[
          { name: 'Início', href: '/' },
          { name: 'Geradores', href: '/geradores' },
          { name: "Inscrição Estadual", href: '/geradores/inscricao-estadual' },
        ]} />
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Gerador de Inscrição Estadual
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Gere números de Inscrição Estadual válidos para testes e desenvolvimento de software.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 mt-6">
          {/* Options */}
          <div className="flex flex-wrap gap-6 mb-6">
            <div className="flex items-center gap-2">
              <label className="text-sm text-gray-700 dark:text-gray-300">
                Estado:
              </label>
              <select
                value={estado}
                onChange={(e) => setEstado(e.target.value)}
                className="rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-sm px-3 py-1.5 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              >
                {Object.entries(estados).map(([uf, { nome }]) => (
                  <option key={uf} value={uf}>{uf} - {nome}</option>
                ))}
              </select>
            </div>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formatted}
                onChange={(e) => setFormatted(e.target.checked)}
                className="w-4 h-4 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
              />
              <span className="text-sm text-gray-700 dark:text-gray-300">
                Com formatação
              </span>
            </label>

            <div className="flex items-center gap-2">
              <label className="text-sm text-gray-700 dark:text-gray-300">
                Quantidade:
              </label>
              <select
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-sm px-3 py-1.5 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              >
                <option value={1}>1</option>
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={25}>25</option>
              </select>
            </div>
          </div>

          {estado !== 'SP' && (
            <div className="mb-4 p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
              <p className="text-sm text-blue-700 dark:text-blue-300">
                <strong>Nota:</strong> Apenas o formato de São Paulo (SP) possui dígitos verificadores calculados. Para outros estados, os dígitos são gerados aleatoriamente no formato correto, mas podem não passar em validações específicas do estado.
              </p>
            </div>
          )}

          {/* Generate Button */}
          <button
            onClick={generate}
            className="w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-semibold rounded-xl hover:from-emerald-700 hover:to-teal-700 shadow-lg hover:shadow-xl transition-all active:scale-95"
          >
            Gerar Inscrição Estadual
          </button>

          {/* Results */}
          {results.length > 0 && (
            <div className="mt-6">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                  Resultado{results.length > 1 ? 's' : ''} — {estado}
                </h2>
                {results.length > 1 && (
                  <button
                    onClick={copyAll}
                    className="text-sm text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1"
                  >
                    {copiedAll ? (
                      <>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        Copiados!
                      </>
                    ) : (
                      'Copiar todos'
                    )}
                  </button>
                )}
              </div>
              <div className="space-y-2">
                {results.map((ie, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between bg-gray-50 dark:bg-gray-800 rounded-xl px-4 py-3"
                  >
                    <code className="text-lg font-mono text-gray-900 dark:text-white">
                      {ie}
                    </code>
                    <button
                      onClick={() => copyToClipboard(ie, index)}
                      className="ml-4 p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                      title="Copiar"
                    >
                      {copiedIndex === index ? (
                        <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      ) : (
                        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                        </svg>
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Disclaimer */}
        <div className="mt-6 p-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl">
          <div className="flex gap-3">
            <svg className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
            <div>
              <p className="text-sm font-semibold text-amber-800 dark:text-amber-200">
                Aviso Importante
              </p>
              <p className="text-sm text-amber-700 dark:text-amber-300 mt-1">
                Para fins de teste e desenvolvimento apenas. Os números gerados são fictícios e não correspondem a empresas reais. O uso indevido de Inscrição Estadual é crime previsto em lei.
              </p>
            </div>
          </div>
        </div>

        {/* SEO Content */}
        <div className="mt-10 prose prose-gray dark:prose-invert max-w-none">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Como funciona o Gerador de Inscrição Estadual?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            A Inscrição Estadual (IE) é o registro obrigatório de empresas que realizam operações sujeitas ao ICMS (Imposto sobre Circulação de Mercadorias e Serviços). Cada estado brasileiro possui seu próprio formato de numeração e regras de validação, definidos pelas respectivas Secretarias da Fazenda (SEFAZ). Nosso gerador implementa o algoritmo completo de validação para o estado de São Paulo, que utiliza um sistema de dígitos verificadores com pesos específicos.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            No formato de São Paulo (SP), a Inscrição Estadual possui 12 dígitos no padrão XXX.XXX.XXX.XXX. O algoritmo funciona da seguinte forma: os primeiros 8 dígitos são gerados aleatoriamente, o 9° dígito é calculado usando pesos [1, 3, 4, 5, 6, 7, 8, 10], os dígitos 10 e 11 são aleatórios, e o 12° dígito é calculado com pesos [3, 2, 10, 9, 8, 7, 6, 5, 4, 3, 2]. Esse sistema de dupla verificação garante que o número gerado seja matematicamente válido para o formato paulista.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Para que serve um Gerador de Inscrição Estadual?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Desenvolvedores de software que trabalham com sistemas fiscais, emissão de notas fiscais eletrônicas (NF-e) e cadastro de empresas frequentemente precisam de números de Inscrição Estadual válidos para testar suas aplicações. Os principais casos de uso incluem:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li><strong>Testes de sistemas fiscais:</strong> Validar campos de IE em sistemas de emissão de NF-e e NFC-e</li>
            <li><strong>Desenvolvimento de ERP:</strong> Popular bancos de dados de teste com dados fictícios de empresas</li>
            <li><strong>Integração com SEFAZ:</strong> Testar comunicação com APIs das Secretarias da Fazenda estaduais</li>
            <li><strong>Testes de e-commerce B2B:</strong> Simular cadastros de empresas compradoras</li>
            <li><strong>QA e automação:</strong> Gerar dados em massa para testes automatizados de sistemas fiscais</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            O que é a Inscrição Estadual?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            A Inscrição Estadual é o número de registro de uma empresa na Secretaria da Fazenda do estado onde ela opera. Esse cadastro é obrigatório para todas as empresas que realizam atividades sujeitas ao ICMS, como comércio de mercadorias, indústria e prestação de serviços de transporte interestadual e intermunicipal. A IE é utilizada em documentos fiscais como notas fiscais, conhecimentos de transporte e outros, sendo essencial para o controle tributário estadual.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            Cada estado define seu próprio formato de numeração. São Paulo utiliza 12 dígitos, enquanto outros estados podem ter de 8 a 14 dígitos. As regras de cálculo dos dígitos verificadores também variam entre os estados, o que torna a validação de IE uma tarefa complexa em sistemas que precisam suportar empresas de todo o Brasil. Empresas isentas de ICMS, como prestadores de serviços puros, podem ter a IE como &quot;ISENTO&quot; em seus cadastros.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Formatos por Estado
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Cada unidade federativa possui seu próprio formato de Inscrição Estadual. Abaixo, listamos os formatos mais comuns: São Paulo (12 dígitos — XXX.XXX.XXX.XXX), Rio de Janeiro (8 dígitos — XX.XXX.XX-X), Minas Gerais (13 dígitos — XXX.XXX.XXX/XXXX), Rio Grande do Sul (10 dígitos — XXX/XXXXXXX), Paraná (10 dígitos — XXXXXXXX-XX), Santa Catarina (9 dígitos — XXX.XXX.XXX), Bahia (9 dígitos — XXXXXX-XX), entre outros. Nosso gerador suporta o formato correto de cada estado, embora apenas para SP os dígitos verificadores sejam calculados algoritmicamente.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Segurança e Legalidade
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            As Inscrições Estaduais geradas por esta ferramenta são números fictícios, criados exclusivamente para fins de teste e desenvolvimento de software. Embora o formato de SP seja matematicamente válido, os números não correspondem a empresas reais cadastradas na SEFAZ. O uso de dados fiscais fictícios em documentos oficiais é crime previsto na legislação tributária brasileira e no Código Penal. Esta ferramenta destina-se exclusivamente ao uso legítimo em ambientes de desenvolvimento e homologação.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Perguntas Frequentes sobre Inscrição Estadual
          </h2>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Qual a diferença entre IE e CNPJ?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            O CNPJ é o cadastro federal de pessoa jurídica, administrado pela Receita Federal. A Inscrição Estadual é o cadastro estadual, administrado pela SEFAZ de cada estado. Uma empresa pode ter um CNPJ e múltiplas IEs se operar em mais de um estado. O CNPJ identifica a empresa nacionalmente, enquanto a IE a identifica perante o fisco estadual para fins de ICMS.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Toda empresa precisa de Inscrição Estadual?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Não. Apenas empresas que realizam atividades sujeitas ao ICMS precisam de IE. Prestadores de serviços puros (que pagam apenas ISS) são isentos da Inscrição Estadual. Nesses casos, o campo IE nos documentos fiscais é preenchido com &quot;ISENTO&quot;. Empresas do Simples Nacional também podem ter IE simplificada dependendo do estado.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Como consultar uma Inscrição Estadual real?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Para verificar se uma Inscrição Estadual é real e está ativa, você pode consultar o cadastro do SINTEGRA (Sistema Integrado de Informações sobre Operações Interestaduais com Mercadorias e Serviços) ou o site da SEFAZ do estado correspondente. Essas consultas retornam informações como razão social, situação cadastral e atividade econômica da empresa.
          </p>
        </div>
        <FaqList items={FAQ_LD} />
      </div>
    </>
  );
}

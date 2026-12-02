'use client';

import { useState, useCallback, useEffect } from 'react';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { FaqList, type FaqLdItem } from '../../components/FaqList';
import { copyText } from '../../lib/clipboard';
import banksData from '../../data/banks.json';

interface BankInfo {
  codigo: string;
  nome: string;
}

// Bancos em destaque (nomes comerciais). Os códigos são conferidos contra a lista oficial
// de instituições (app/data/banks.json, atualizada no prebuild via BrasilAPI); códigos que
// deixarem de existir são descartados automaticamente. Ex.: o Banco Modal (746) foi
// incorporado pela XP e saiu do cadastro — substituído pelo Banco XP (348).
const POPULAR_BANKS: BankInfo[] = [
  { codigo: '001', nome: 'Banco do Brasil' },
  { codigo: '237', nome: 'Bradesco' },
  { codigo: '341', nome: 'Itaú Unibanco' },
  { codigo: '104', nome: 'Caixa Econômica Federal' },
  { codigo: '033', nome: 'Santander' },
  { codigo: '260', nome: 'Nubank' },
  { codigo: '077', nome: 'Banco Inter' },
  { codigo: '336', nome: 'C6 Bank' },
  { codigo: '212', nome: 'Banco Original' },
  { codigo: '348', nome: 'Banco XP' },
];

const REGISTRY: BankInfo[] = (banksData as { bancos: BankInfo[] }).bancos ?? [];
const REGISTRY_CODES = new Set(REGISTRY.map((b) => b.codigo));

const banks: BankInfo[] =
  REGISTRY_CODES.size > 0 ? POPULAR_BANKS.filter((b) => REGISTRY_CODES.has(b.codigo)) : POPULAR_BANKS;
const popularCodes = new Set(banks.map((b) => b.codigo));
const otherBanks: BankInfo[] = REGISTRY.filter((b) => !popularCodes.has(b.codigo));

function calcCheckDigit(digits: number[]): number {
  const weights = [2, 3, 4, 5, 6, 7, 8, 9];
  let sum = 0;
  for (let i = digits.length - 1, w = 0; i >= 0; i--, w++) {
    sum += digits[i] * weights[w % weights.length];
  }
  const remainder = sum % 11;
  if (remainder === 0 || remainder === 1) return 0;
  return 11 - remainder;
}

interface AccountResult {
  banco: string;
  bancoNome: string;
  agencia: string;
  agenciaDigito: string;
  conta: string;
  contaDigito: string;
  formatted: string;
}

function generateAccount(bankCode: string, format: boolean): AccountResult {
  let bank: BankInfo;
  if (bankCode === 'random') {
    bank = banks[Math.floor(Math.random() * banks.length)];
  } else {
    bank = banks.find(b => b.codigo === bankCode) || otherBanks.find(b => b.codigo === bankCode) || banks[0];
  }

  // Agência: 4 dígitos
  const agDigits: number[] = [];
  for (let i = 0; i < 4; i++) {
    agDigits.push(Math.floor(Math.random() * 10));
  }
  const agCheck = calcCheckDigit(agDigits);

  // Conta: 8 dígitos
  const ccDigits: number[] = [];
  for (let i = 0; i < 8; i++) {
    ccDigits.push(Math.floor(Math.random() * 10));
  }
  const ccCheck = calcCheckDigit(ccDigits);

  const agencia = agDigits.join('');
  const conta = ccDigits.join('');

  let formatted: string;
  if (format) {
    formatted = `Banco ${bank.codigo} / Ag ${agencia}-${agCheck} / CC ${conta}-${ccCheck}`;
  } else {
    formatted = `${bank.codigo}${agencia}${agCheck}${conta}${ccCheck}`;
  }

  return {
    banco: bank.codigo,
    bancoNome: bank.nome,
    agencia,
    agenciaDigito: agCheck.toString(),
    conta,
    contaDigito: ccCheck.toString(),
    formatted,
  };
}

// Perguntas do JSON-LD FAQPage — também exibidas na página via <FaqList />.
const FAQ_LD: FaqLdItem[] = [
    {
      '@type': 'Question',
      name: 'O que é o dígito verificador da agência e conta?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'O dígito verificador é um número calculado a partir dos demais dígitos usando um algoritmo de módulo 11. Ele serve para detectar erros de digitação, garantindo que transferências e pagamentos sejam direcionados à conta correta.',
      },
    },
    {
      '@type': 'Question',
      name: 'A conta bancária gerada é real?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Não. Os números são gerados aleatoriamente e não correspondem a contas reais em nenhum banco. Eles são destinados exclusivamente para testes de software.',
      },
    },
    {
      '@type': 'Question',
      name: 'Posso usar os dados gerados para receber transferências?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Não. Os dados são fictícios e não estão vinculados a nenhuma conta bancária real. Qualquer tentativa de transferência para esses dados resultará em erro.',
      },
    },
    {
      '@type': 'Question',
      name: 'Por que o formato varia entre bancos?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Cada banco pode ter regras ligeiramente diferentes para o cálculo do dígito verificador e para o tamanho da conta. Nosso gerador usa um formato padronizado com 4 dígitos de agência e 8 dígitos de conta para todos os bancos.',
      },
    },
];

export default function GeradorContaBancariaPage() {
  const [bankCode, setBankCode] = useState('random');
  const [isFormatted, setIsFormatted] = useState(true);
  const [quantity, setQuantity] = useState(1);
  // Gerado só no cliente (após a montagem) para evitar divergência de hidratação
  const [results, setResults] = useState<AccountResult[]>([]);
  useEffect(() => {
    setResults([generateAccount('random', true)]);
  }, []);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);

  const generate = useCallback(() => {
    const items: AccountResult[] = [];
    for (let i = 0; i < quantity; i++) {
      items.push(generateAccount(bankCode, isFormatted));
    }
    setResults(items);
    setCopiedIndex(null);
    setCopiedAll(false);
  }, [bankCode, isFormatted, quantity]);

  const copyToClipboard = useCallback(async (text: string, index: number) => {
    await copyText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 1500);
  }, []);

  const copyAll = useCallback(async () => {
    await copyText(results.map(r => r.formatted).join('\n'));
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
            name: 'Gerador de Conta Bancária - GeradorFacil',
            url: 'https://geradorfacil.com/geradores/conta-bancaria',
            description: 'Gere números de conta bancária válidos para testes e desenvolvimento.',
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
          __html: JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"Como gerar uma conta bancária válida","description":"Passo a passo para usar o Conta Bancária.","step":[{"@type":"HowToStep","position":1,"name":"Passo 1","text":"Selecione o banco desejado"},{"@type":"HowToStep","position":2,"name":"Passo 2","text":"Defina a quantidade"},{"@type":"HowToStep","position":3,"name":"Passo 3","text":"Clique em \"Gerar Conta Bancária\""},{"@type":"HowToStep","position":4,"name":"Passo 4","text":"Copie a agência e a conta geradas"}]}),
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[
          { name: 'Início', href: '/' },
          { name: 'Geradores', href: '/geradores' },
          { name: "Conta Bancária", href: '/geradores/conta-bancaria' },
        ]} />
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Gerador de Conta Bancária
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Gere números de conta bancária com agência e dígito verificador para testes e desenvolvimento de software.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 mt-6">
          {/* Options */}
          <div className="flex flex-wrap gap-6 mb-6">
            <div className="flex items-center gap-2">
              <label className="text-sm text-gray-700 dark:text-gray-300">
                Banco:
              </label>
              <select
                value={bankCode}
                onChange={(e) => setBankCode(e.target.value)}
                className="rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-sm px-3 py-1.5 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              >
                <option value="random">Aleatório</option>
                <optgroup label="Principais bancos">
                  {banks.map((bank) => (
                    <option key={bank.codigo} value={bank.codigo}>
                      {bank.codigo} - {bank.nome}
                    </option>
                  ))}
                </optgroup>
                {otherBanks.length > 0 && (
                  <optgroup label="Todas as instituições (lista oficial)">
                    {otherBanks.map((bank) => (
                      <option key={bank.codigo} value={bank.codigo}>
                        {bank.codigo} - {bank.nome}
                      </option>
                    ))}
                  </optgroup>
                )}
              </select>
            </div>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={isFormatted}
                onChange={(e) => setIsFormatted(e.target.checked)}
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

          {/* Generate Button */}
          <button
            onClick={generate}
            className="w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-semibold rounded-xl hover:from-emerald-700 hover:to-teal-700 shadow-lg hover:shadow-xl transition-all active:scale-95"
          >
            Gerar Conta Bancária
          </button>

          {/* Results */}
          {results.length > 0 && (
            <div className="mt-6">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                  Resultado{results.length > 1 ? 's' : ''}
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
                {results.map((account, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between bg-gray-50 dark:bg-gray-800 rounded-xl px-4 py-3"
                  >
                    <div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                        {account.bancoNome}
                      </div>
                      <code className="text-lg font-mono text-gray-900 dark:text-white">
                        {account.formatted}
                      </code>
                    </div>
                    <button
                      onClick={() => copyToClipboard(account.formatted, index)}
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
                Para fins de teste e desenvolvimento apenas. Os dados gerados são fictícios e não correspondem a contas bancárias reais. O uso indevido de dados bancários é crime previsto em lei.
              </p>
            </div>
          </div>
        </div>

        {/* SEO Content */}
        <div className="mt-10 prose prose-gray dark:prose-invert max-w-none">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Como funciona o Gerador de Conta Bancária?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            O gerador de conta bancária cria dados bancários fictícios completos, incluindo código do banco, número da agência com dígito verificador e número da conta corrente com dígito verificador. Os dígitos verificadores são calculados usando o algoritmo módulo 11, que é o padrão utilizado pela maioria dos bancos brasileiros para validar números de agência e conta.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            O algoritmo módulo 11 funciona multiplicando cada dígito por pesos crescentes (2, 3, 4, 5, 6, 7, 8, 9), somando os resultados e calculando o resto da divisão por 11. Se o resto for 0 ou 1, o dígito verificador é 0; caso contrário, é 11 menos o resto. Esse sistema garante alta capacidade de detecção de erros de digitação, protegendo transferências e pagamentos contra erros humanos.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Bancos Suportados
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Nosso gerador inclui os principais bancos brasileiros, tanto tradicionais quanto digitais:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li><strong>Banco do Brasil (001):</strong> Maior banco público do Brasil, fundado em 1808</li>
            <li><strong>Bradesco (237):</strong> Um dos maiores bancos privados, com extensa rede de agências</li>
            <li><strong>Itaú Unibanco (341):</strong> Maior banco privado da América Latina</li>
            <li><strong>Caixa Econômica Federal (104):</strong> Banco público responsável pelo FGTS e programas habitacionais</li>
            <li><strong>Santander (033):</strong> Maior banco estrangeiro operando no Brasil</li>
            <li><strong>Nubank (260):</strong> Maior banco digital do mundo em número de clientes</li>
            <li><strong>Banco Inter (077):</strong> Banco digital com conta gratuita e marketplace integrado</li>
            <li><strong>C6 Bank (336):</strong> Banco digital com conta global e cartão internacional</li>
          </ul>
          <p className="text-gray-600 dark:text-gray-400">
            Além dos bancos em destaque, o seletor traz {REGISTRY.length > 0 ? `as ${REGISTRY.length} instituições` : 'as instituições'}{' '}
            com código de compensação (COMPE) da lista oficial de participantes do sistema de
            pagamentos, atualizada automaticamente a partir dos dados públicos do Banco Central. Assim
            você pode gerar dados de teste também para cooperativas de crédito, bancos regionais e
            instituições de pagamento.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Para que serve um Gerador de Conta Bancária?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Desenvolvedores de sistemas financeiros, fintechs e e-commerces precisam de dados bancários fictícios para testar suas aplicações. Os principais cenários de uso incluem:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li><strong>Testes de cadastro:</strong> Validar formulários que coletam dados bancários de clientes ou fornecedores</li>
            <li><strong>Desenvolvimento de fintechs:</strong> Testar funcionalidades de transferência, pagamento e conciliação</li>
            <li><strong>Integração bancária:</strong> Testar integrações com APIs bancárias e sistemas de pagamento</li>
            <li><strong>Geração de boletos:</strong> Testar sistemas de emissão de boletos e cobranças</li>
            <li><strong>Testes de folha de pagamento:</strong> Simular cadastros bancários de funcionários em sistemas de RH</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Estrutura dos Dados Bancários no Brasil
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            No sistema bancário brasileiro, uma conta é identificada por três elementos principais: o código do banco (3 dígitos, atribuído pelo Banco Central), o número da agência (geralmente 4 dígitos com dígito verificador) e o número da conta corrente (varia entre 5 e 12 dígitos com dígito verificador, dependendo do banco). Esses dados são necessários para realizar transferências via TED, DOC ou Pix por dados bancários.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            Com a popularização do Pix em 2020, o uso direto de dados bancários (agência e conta) para transferências diminuiu, sendo substituído por chaves Pix (CPF, e-mail, telefone ou chave aleatória). No entanto, os dados bancários continuam sendo essenciais para recebimento de salários, benefícios governamentais, investimentos e operações entre instituições financeiras.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Segurança e Legalidade
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Os dados bancários gerados por esta ferramenta são completamente fictícios e não correspondem a contas reais em nenhum banco. Os números de agência e conta são aleatórios, e embora os dígitos verificadores sejam calculados corretamente, os dados não estão vinculados a nenhum correntista. O uso de dados bancários alheios para fins fraudulentos é crime previsto nos artigos 171 (estelionato) e 298 (falsificação de documento) do Código Penal Brasileiro. Esta ferramenta destina-se exclusivamente a testes de software e desenvolvimento.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Perguntas Frequentes sobre Conta Bancária
          </h2>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">O que é o código do banco?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            O código do banco (ou código COMPE) é um número de 3 dígitos atribuído pelo Banco Central do Brasil a cada instituição financeira autorizada a operar no país. Ele é usado para identificar o banco em transferências, boletos e outros documentos financeiros. Por exemplo, 001 é o Banco do Brasil, 341 é o Itaú e 104 é a Caixa.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Todos os bancos usam o mesmo formato?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Não. Embora o formato geral (agência + conta + dígitos verificadores) seja padrão, cada banco pode ter variações no tamanho da conta, no cálculo do dígito verificador e na formatação. Nosso gerador usa um formato padronizado (4 dígitos de agência + 8 dígitos de conta) que é compatível com a maioria dos sistemas.
          </p>
        </div>
        <FaqList items={FAQ_LD} />
      </div>
    </>
  );
}

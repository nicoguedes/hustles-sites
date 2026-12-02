'use client';

import { useState, useCallback, useEffect } from 'react';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { FaqList, type FaqLdItem } from '../../components/FaqList';
import { copyText } from '../../lib/clipboard';
import { generateCNPJ } from '../../lib/cnpj';

// Perguntas do JSON-LD FAQPage — também exibidas na página via <FaqList />.
const FAQ_LD: FaqLdItem[] = [
    {
      '@type': 'Question',
      name: 'O que é CNPJ e qual sua estrutura?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'CNPJ (Cadastro Nacional da Pessoa Jurídica) é o registro que identifica empresas na Receita Federal. Ele possui 14 dígitos: os 8 primeiros identificam a empresa, os 4 seguintes indicam a filial (0001 para matriz) e os 2 últimos são dígitos verificadores.',
      },
    },
    {
      '@type': 'Question',
      name: 'Para que serve um gerador de CNPJ?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'O gerador de CNPJ é utilizado por desenvolvedores de software para testar formulários, sistemas de emissão de notas fiscais e aplicações que exigem validação de CNPJ. Os números gerados são matematicamente válidos mas não correspondem a empresas reais.',
      },
    },
    {
      '@type': 'Question',
      name: 'O CNPJ gerado pode ser usado para abrir empresa?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Não. O CNPJ gerado é apenas um número fictício válido matematicamente. Para abrir uma empresa, é necessário fazer o registro nos órgãos competentes como Junta Comercial e Receita Federal, que atribuirão um CNPJ real à sua empresa.',
      },
    },
    {
      '@type': 'Question',
      name: 'Qual a diferença entre CNPJ de matriz e filial?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A diferença está nos dígitos 9 a 12 do CNPJ. A matriz sempre possui o código 0001, enquanto as filiais recebem numeração sequencial como 0002, 0003 e assim por diante. Nosso gerador sempre cria CNPJs com código de matriz (0001).',
      },
    },
];

export default function GeradorCNPJPage() {
  // Gerado só no cliente (após a montagem) para evitar divergência de hidratação
  const [cnpjs, setCnpjs] = useState<string[]>([]);
  useEffect(() => {
    setCnpjs([generateCNPJ(true)]);
  }, []);
  const [formatted, setFormatted] = useState(true);
  const [alfanumerico, setAlfanumerico] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);

  const generate = useCallback(() => {
    const results: string[] = [];
    for (let i = 0; i < quantity; i++) {
      results.push(generateCNPJ(formatted, alfanumerico));
    }
    setCnpjs(results);
    setCopiedIndex(null);
    setCopiedAll(false);
  }, [formatted, alfanumerico, quantity]);

  const copyToClipboard = useCallback(async (text: string, index: number) => {
    await copyText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 1500);
  }, []);

  const copyAll = useCallback(async () => {
    await copyText(cnpjs.join('\n'));
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 1500);
  }, [cnpjs]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Gerador de CNPJ - GeradorFacil',
            url: 'https://geradorfacil.com/geradores/cnpj',
            description: 'Gere números de CNPJ válidos para testes e desenvolvimento.',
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
          __html: JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"Como gerar um CNPJ válido","description":"Passo a passo para usar o Gerador de CNPJ.","step":[{"@type":"HowToStep","position":1,"name":"Passo 1","text":"Marque a opção de formatação se desejar"},{"@type":"HowToStep","position":2,"name":"Passo 2","text":"Selecione a quantidade desejada"},{"@type":"HowToStep","position":3,"name":"Passo 3","text":"Clique em \"Gerar CNPJ\""},{"@type":"HowToStep","position":4,"name":"Passo 4","text":"Copie o CNPJ ou todos os resultados gerados"}]}),
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[
          { name: 'Início', href: '/' },
          { name: 'Geradores', href: '/geradores' },
          { name: "Gerador de CNPJ", href: '/geradores/cnpj' },
        ]} />
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Gerador de CNPJ
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Gere números de CNPJ válidos para testes e desenvolvimento de software.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 mt-6">
          <div className="flex flex-wrap gap-6 mb-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formatted}
                onChange={(e) => setFormatted(e.target.checked)}
                className="w-4 h-4 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
              />
              <span className="text-sm text-gray-700 dark:text-gray-300">
                Com formatação (xx.xxx.xxx/xxxx-xx)
              </span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={alfanumerico}
                onChange={(e) => setAlfanumerico(e.target.checked)}
                className="w-4 h-4 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
              />
              <span className="text-sm text-gray-700 dark:text-gray-300">
                CNPJ alfanumérico (novo formato 2026)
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

          <button
            onClick={generate}
            className="w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-semibold rounded-xl hover:from-emerald-700 hover:to-teal-700 shadow-lg hover:shadow-xl transition-all active:scale-95"
          >
            Gerar CNPJ
          </button>

          {cnpjs.length > 0 && (
            <div className="mt-6">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                  Resultado{cnpjs.length > 1 ? 's' : ''}
                </h2>
                {cnpjs.length > 1 && (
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
                {cnpjs.map((cnpj, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between bg-gray-50 dark:bg-gray-800 rounded-xl px-4 py-3"
                  >
                    <code className="text-lg font-mono text-gray-900 dark:text-white">
                      {cnpj}
                    </code>
                    <button
                      onClick={() => copyToClipboard(cnpj, index)}
                      className="ml-4 p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                      title="Copiar"
                    >
                      {copiedIndex === index ? (
                        <svg className="w-5 h-5 text-emerald-500 animate-copy" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                Para fins de teste e desenvolvimento apenas. Os números gerados são matematicamente válidos, mas não correspondem a empresas reais. O uso indevido de CNPJ é crime previsto em lei.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 prose prose-gray dark:prose-invert max-w-none">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Como funciona o Gerador de CNPJ?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            O CNPJ (Cadastro Nacional da Pessoa Jurídica) é composto por 14 dígitos numéricos no formato XX.XXX.XXX/XXXX-XX. Os primeiros 8 dígitos identificam a empresa, os 4 seguintes identificam o estabelecimento (0001 para a matriz, 0002 em diante para filiais), e os 2 últimos são dígitos verificadores calculados pelo algoritmo módulo 11 da Receita Federal.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            O cálculo dos dígitos verificadores utiliza pesos específicos: para o primeiro dígito, os pesos são 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2; para o segundo, são 6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2. Essa validação em dois estágios garante que erros de digitação sejam detectados com alta confiabilidade.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Para que serve um Gerador de CNPJ?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Desenvolvedores de software precisam de números de CNPJ válidos para diversas finalidades de teste:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li><strong>Sistemas de cadastro empresarial:</strong> Testar formulários que exigem CNPJ válido para cadastro de fornecedores, clientes PJ e parceiros comerciais</li>
            <li><strong>Emissão de notas fiscais eletrônicas (NF-e):</strong> Validar campos de CNPJ do emitente e destinatário em ambientes de homologação</li>
            <li><strong>Integração com SEFAZ:</strong> Testar comunicação com web services da Secretaria da Fazenda que exigem CNPJ válido</li>
            <li><strong>Sistemas ERP:</strong> Popular dados de teste em módulos fiscais e contábeis</li>
            <li><strong>APIs de consulta de CNPJ:</strong> Testar endpoints que recebem e validam CNPJ</li>
            <li><strong>Testes automatizados:</strong> Gerar dados de massa para testes de carga e performance</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            O que é o CNPJ?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            O CNPJ (Cadastro Nacional da Pessoa Jurídica) é o registro que identifica uma empresa junto à Receita Federal do Brasil. Toda pessoa jurídica — seja empresa, associação, fundação ou qualquer organização — precisa de um CNPJ para operar legalmente no Brasil. O CNPJ é necessário para abrir conta bancária empresarial, emitir notas fiscais, contratar funcionários, participar de licitações e realizar praticamente qualquer atividade comercial formal.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            Além de identificar a empresa, o CNPJ também contém informações sobre o tipo societário, o regime tributário (Simples Nacional, Lucro Presumido ou Lucro Real), a atividade econômica principal (CNAE) e o endereço do estabelecimento.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Estrutura do CNPJ
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            O CNPJ é dividido em quatro partes:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li><strong>Inscrição (8 dígitos):</strong> Número base que identifica a empresa</li>
            <li><strong>Filial (4 dígitos):</strong> Identifica o estabelecimento — 0001 para a matriz, números subsequentes para filiais</li>
            <li><strong>Dígitos verificadores (2 dígitos):</strong> Calculados automaticamente para validação</li>
          </ul>
          <p className="text-gray-600 dark:text-gray-400">
            Por exemplo, no CNPJ 11.222.333/0001-81, &quot;11222333&quot; é a inscrição, &quot;0001&quot; indica que é a matriz, e &quot;81&quot; são os dígitos verificadores.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            CNPJ alfanumérico: o novo formato
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Desde julho de 2026, a Receita Federal passou a emitir CNPJs alfanuméricos para novas
            inscrições (Instrução Normativa RFB nº 2.229/2024). O tamanho continua sendo de 14
            posições, mas as 12 primeiras (raiz e ordem do estabelecimento) podem conter letras de A
            a Z além de números; os dois dígitos verificadores continuam numéricos. Os CNPJs já
            existentes não mudam.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            O cálculo dos dígitos verificadores segue o mesmo módulo 11, com uma diferença: cada
            caractere é convertido pelo seu código ASCII menos 48 — os números valem de 0 a 9 e as
            letras de 17 (A) a 42 (Z). No exemplo oficial 12.ABC.345/01DE-35, os dígitos
            verificadores &quot;35&quot; são obtidos dessa forma. Marque a opção &quot;CNPJ
            alfanumérico&quot; acima para gerar números no novo formato e testar se o seu sistema
            já aceita letras no campo de CNPJ — use o{' '}
            <a href="/validadores/cnpj" className="text-emerald-600 dark:text-emerald-400 hover:underline">validador de CNPJ</a>{' '}
            para conferir.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Perguntas Frequentes sobre CNPJ
          </h2>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Qual a diferença entre CNPJ de matriz e filial?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            A diferença está nos dígitos 9 a 12 do CNPJ (após a barra). A matriz sempre possui o código 0001, enquanto as filiais recebem numeração sequencial (0002, 0003, etc.). Nosso gerador sempre cria CNPJs com código de matriz.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">O CNPJ gerado é de uma empresa real?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Não. Os números são gerados aleatoriamente, seguindo apenas a validação matemática. Eles não correspondem a empresas cadastradas na Receita Federal e devem ser usados exclusivamente para fins de teste e desenvolvimento.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Posso usar o CNPJ gerado para abrir uma empresa?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Não. O CNPJ real é atribuído exclusivamente pela Receita Federal durante o processo de registro da empresa. O número gerado aqui é fictício e serve apenas para testes de software. Para abrir uma empresa, procure um contador ou acesse o portal da Receita Federal.
          </p>
        </div>

        <FaqList items={FAQ_LD} />

      </div>
    </>
  );
}

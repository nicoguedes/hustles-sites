'use client';

import { useState, useCallback, useEffect } from 'react';
import { generateCertidao } from '../certidao/_generator';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { FaqList, type FaqLdItem } from '../../components/FaqList';
import { copyText } from '../../lib/clipboard';

// Perguntas do JSON-LD FAQPage — também exibidas na página via <FaqList />.
const FAQ_LD: FaqLdItem[] = [
    {
      '@type': 'Question',
      name: 'O que é a matrícula da certidão de óbito?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A matrícula da certidão de óbito é um número único de 32 dígitos atribuído a cada registro de falecimento nos Cartórios de Registro Civil, seguindo o padrão nacional definido pelo CNJ. O tipo do livro “4” (Livro C), na 15ª posição, identifica o registro como certidão de óbito.',
      },
    },
    {
      '@type': 'Question',
      name: 'Em quanto tempo a certidão de óbito deve ser emitida?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'O registro de óbito deve ser feito em até 24 horas após o falecimento, com base na Declaração de Óbito emitida pelo médico. A certidão em si pode ser solicitada imediatamente após o registro e é necessária para o sepultamento ou cremação.',
      },
    },
    {
      '@type': 'Question',
      name: 'Qual dígito identifica a certidão de óbito na matrícula?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'É o 15º dígito, o tipo do livro: “4” corresponde ao Livro C (óbito) e “5” ao Livro C Auxiliar (natimorto). A 9ª e a 10ª posições trazem sempre o código 55, que identifica o Registro Civil das Pessoas Naturais.',
      },
    },
    {
      '@type': 'Question',
      name: 'Em quais sistemas desenvolvedores geram certidões de óbito fictícias?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Inventário digital, pensão por morte no INSS, encerramento de contas bancárias, cancelamento de documentos (CPF, título de eleitor, CNH), integrações com o SIM (Sistema de Informações sobre Mortalidade) e sistemas funerários.',
      },
    },
    {
      '@type': 'Question',
      name: 'É legal gerar certidão de óbito para teste?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sim, para fins exclusivos de testes de software e desenvolvimento. Os números são fictícios e não correspondem a registros reais. Usá-los para simular um óbito real, fraudar pensões ou cancelar documentos de terceiros é crime previsto no artigo 297 do Código Penal.',
      },
    },
];

export default function GeradorCertidaoObitoPage() {
  // Gerado só no cliente (após a montagem) para evitar divergência de hidratação
  const [results, setResults] = useState<string[]>([]);
  useEffect(() => {
    setResults([generateCertidao('obito', true)]);
  }, []);
  const [formatted, setFormatted] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);

  const generate = useCallback(() => {
    const newResults: string[] = [];
    for (let i = 0; i < quantity; i++) {
      newResults.push(generateCertidao('obito', formatted));
    }
    setResults(newResults);
    setCopiedIndex(null);
    setCopiedAll(false);
  }, [formatted, quantity]);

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
            name: 'Gerador de Certidão de Óbito - GeradorFacil',
            url: 'https://geradorfacil.com/geradores/certidao-obito',
            description:
              'Gere números de matrícula de certidão de óbito válidos para testes e desenvolvimento de software.',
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
          __html: JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"Como gerar uma certidão de óbito","description":"Passo a passo para usar o Certidão de Óbito.","step":[{"@type":"HowToStep","position":1,"name":"Passo 1","text":"Selecione o formato preferido"},{"@type":"HowToStep","position":2,"name":"Passo 2","text":"Defina a quantidade"},{"@type":"HowToStep","position":3,"name":"Passo 3","text":"Clique em \"Gerar Certidão de Óbito\""},{"@type":"HowToStep","position":4,"name":"Passo 4","text":"Copie a matrícula gerada"}]}),
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[
          { name: 'Início', href: '/' },
          { name: 'Geradores', href: '/geradores' },
          { name: "Certidão de Óbito", href: '/geradores/certidao-obito' },
        ]} />
        <div className="mb-8">
          <nav className="text-sm text-gray-500 dark:text-gray-400 mb-2">
            <a href="/geradores/certidao" className="hover:text-emerald-600 dark:hover:text-emerald-400">Geradores de Certidão</a>
            <span className="mx-2">/</span>
            <span>Óbito</span>
          </nav>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Gerador de Certidão de Óbito
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Gere números de matrícula de certidão de óbito (Livro C, tipo 4) válidos no padrão de 32 dígitos do CNJ, prontos para uso em testes de software.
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

          <button
            onClick={generate}
            className="w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-semibold rounded-xl hover:from-emerald-700 hover:to-teal-700 shadow-lg hover:shadow-xl transition-all active:scale-95"
          >
            Gerar Certidão de Óbito
          </button>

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
                {results.map((result, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between bg-gray-50 dark:bg-gray-800 rounded-xl px-4 py-3"
                  >
                    <code className="text-sm sm:text-lg font-mono text-gray-900 dark:text-white break-all">
                      {result}
                    </code>
                    <button
                      onClick={() => copyToClipboard(result, index)}
                      className="ml-4 p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors flex-shrink-0"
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
                Apenas para testes de software e desenvolvimento. Os números gerados são matematicamente válidos no formato do CNJ, mas não correspondem a registros reais. A falsificação de certidão de óbito é crime previsto no artigo 297 do Código Penal.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 p-5 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-xl">
          <h2 className="text-sm font-semibold text-emerald-900 dark:text-emerald-200 mb-3">
            Veja também
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <a href="/geradores/certidao-nascimento" className="text-sm text-emerald-700 dark:text-emerald-300 hover:underline">
              → Gerador de Certidão de Nascimento
            </a>
            <a href="/geradores/certidao-casamento" className="text-sm text-emerald-700 dark:text-emerald-300 hover:underline">
              → Gerador de Certidão de Casamento
            </a>
            <a href="/geradores/certidao" className="text-sm text-emerald-700 dark:text-emerald-300 hover:underline">
              → Gerador de todos os tipos
            </a>
          </div>
        </div>

        <div className="mt-10 prose prose-gray dark:prose-invert max-w-none">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            O que é a certidão de óbito?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            A certidão de óbito é o documento oficial que comprova, com fé pública, o falecimento de uma pessoa no Brasil. É emitida pelos Cartórios de Registro Civil das Pessoas Naturais a partir da Declaração de Óbito (DO) preenchida por um médico e contém informações como nome completo do falecido, data, hora e local do falecimento, causa da morte (quando divulgável), filiação, estado civil, profissão e, em muitos casos, se deixou bens ou dependentes. É um documento indispensável para autorizar o sepultamento ou cremação, dar início a processos de inventário, pedir pensão por morte, encerrar contas bancárias e cancelar documentos do falecido.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Como funciona a matrícula da certidão de óbito
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            A matrícula da certidão de óbito segue o mesmo padrão de 32 dígitos definido pelo CNJ para todas as certidões de registro civil. O que a distingue é o <strong>tipo do livro 4</strong> (Livro C), que aparece na 15ª posição da matrícula. A estrutura completa é <code>CCCCCC.AA.55.YYYY.L.NNNNN.FFF.TTTTTTT-DD</code>:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li><strong>CCCCCC:</strong> Código Nacional da Serventia (CNS) responsável pelo registro do óbito</li>
            <li><strong>AA:</strong> código do acervo (01 próprio, 02 incorporado)</li>
            <li><strong>55:</strong> código do Registro Civil das Pessoas Naturais</li>
            <li><strong>YYYY:</strong> ano do registro do óbito</li>
            <li><strong>L = 4:</strong> tipo do livro — Livro C, específico para óbito</li>
            <li><strong>15 dígitos:</strong> número do livro (5), da folha (3) e do termo (7)</li>
            <li><strong>2 dígitos finais:</strong> verificadores calculados por módulo 11</li>
          </ul>
          <p className="text-gray-600 dark:text-gray-400">
            Desde o Provimento nº 46/2015 do CNJ, as certidões de óbito também alimentam a Central de Informações do Registro Civil (CRC), que unifica os registros nacionais e permite consultas eletrônicas. Isso significa que qualquer sistema integrado à CRC deve conseguir lidar com matrículas no formato padronizado.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Cenários de uso em testes de software
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Muitos sistemas públicos e privados precisam lidar com o registro de óbito como chave de busca ou como campo obrigatório em fluxos específicos. Entre os casos mais comuns em desenvolvimento:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li><strong>Pensão por morte no INSS:</strong> dependentes precisam informar a matrícula da certidão de óbito ao solicitar o benefício</li>
            <li><strong>Inventário extrajudicial:</strong> cartórios e plataformas jurídicas exigem a matrícula como chave do procedimento</li>
            <li><strong>Encerramento de contas bancárias:</strong> bancos têm fluxos específicos para tratar do falecimento de titulares de conta e cartão</li>
            <li><strong>Cancelamento de CPF, título de eleitor, CNH e RG:</strong> sistemas da Receita Federal, TSE, Detrans e SSPs aceitam a matrícula como comprovação</li>
            <li><strong>Sistemas funerários:</strong> funerárias e cemitérios registram a matrícula em sistemas de autorização de sepultamento e cremação</li>
            <li><strong>Seguros de vida:</strong> seguradoras usam a matrícula para liberar o pagamento do capital segurado</li>
            <li><strong>Integração com o SIM:</strong> o Sistema de Informações sobre Mortalidade do Ministério da Saúde consome dados estatísticos alimentados pelos cartórios</li>
            <li><strong>Testamento e cédula de crédito:</strong> sistemas de notariado digital validam a matrícula ao abrir sucessão</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Como usar o gerador
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Escolha se quer o número formatado ou bruto (só os 32 dígitos), defina a quantidade que precisa, e clique em <strong>Gerar Certidão de Óbito</strong>. Você pode copiar cada resultado individualmente ou usar “Copiar todos” para levar a lista inteira para sua ferramenta de teste. O processamento é 100% local no seu navegador — nada é enviado para servidor algum.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Uso responsável e implicações legais
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Os números são fictícios. O algoritmo gera combinações válidas no formato exigido pelo CNJ, mas nenhuma delas corresponde a um registro real em cartórios brasileiros. O uso legítimo é exclusivo para testes de software, QA, ambientes de homologação e simulações técnicas em desenvolvimento. O uso indevido — como tentar receber pensão por morte fraudulentamente, simular o falecimento de alguém ainda vivo ou cancelar documentos de terceiros — é crime gravíssimo previsto no artigo 297 do Código Penal (falsificação de documento público), com pena de reclusão de 2 a 6 anos e multa, podendo ainda configurar estelionato e fraude contra a Previdência Social. Nunca use essa ferramenta para nada além do propósito técnico.
          </p>
        </div>
        <FaqList items={FAQ_LD} />
      </div>
    </>
  );
}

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
      name: 'O que é a matrícula da certidão de casamento?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A matrícula da certidão de casamento é um número único de 32 dígitos estabelecido pelo CNJ que identifica o registro civil de um casamento no Brasil. O tipo do livro “2” (Livro B), na 15ª posição, é o que diferencia a certidão de casamento das de nascimento (1) e óbito (4).',
      },
    },
    {
      '@type': 'Question',
      name: 'O que muda na matrícula em caso de averbação (separação, divórcio, alteração de nome)?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A matrícula do registro original permanece a mesma. Averbações (divórcio, alteração de nome, conversão de união estável, regime de bens) são anotadas no registro original e a certidão atualizada continua referindo-se à mesma matrícula de 32 dígitos.',
      },
    },
    {
      '@type': 'Question',
      name: 'Qual dígito identifica a certidão de casamento na matrícula?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'É o 15º dígito, o tipo do livro: “2” corresponde ao Livro B (casamento civil) e “3” ao Livro B Auxiliar (casamento religioso com efeito civil). O “01” ou “02” logo após os 6 dígitos da serventia é o código do acervo (próprio ou incorporado), e não o tipo de certidão.',
      },
    },
    {
      '@type': 'Question',
      name: 'Em quais cenários desenvolvedores precisam gerar certidões de casamento?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sistemas de inventário, previdência (pensão por morte), divórcio, alteração de nome, INSS, declaração conjunta de IR e qualquer aplicação jurídica ou cartorial que exija matrícula válida no formato CNJ.',
      },
    },
    {
      '@type': 'Question',
      name: 'É legal gerar certidão de casamento para teste?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sim, para fins exclusivos de testes de software e desenvolvimento. Os números gerados são fictícios. Usá-los para simular um casamento real, fraudar cadastros ou induzir terceiros a erro configura falsificação de documento público, crime previsto no artigo 297 do Código Penal.',
      },
    },
];

export default function GeradorCertidaoCasamentoPage() {
  // Gerado só no cliente (após a montagem) para evitar divergência de hidratação
  const [results, setResults] = useState<string[]>([]);
  useEffect(() => {
    setResults([generateCertidao('casamento', true)]);
  }, []);
  const [formatted, setFormatted] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);

  const generate = useCallback(() => {
    const newResults: string[] = [];
    for (let i = 0; i < quantity; i++) {
      newResults.push(generateCertidao('casamento', formatted));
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
            name: 'Gerador de Certidão de Casamento - GeradorFacil',
            url: 'https://geradorfacil.com/geradores/certidao-casamento',
            description:
              'Gere números de matrícula de certidão de casamento válidos para testes e desenvolvimento de software.',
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
          __html: JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"Como gerar uma certidão de casamento","description":"Passo a passo para usar o Certidão de Casamento.","step":[{"@type":"HowToStep","position":1,"name":"Passo 1","text":"Selecione o formato preferido"},{"@type":"HowToStep","position":2,"name":"Passo 2","text":"Defina a quantidade"},{"@type":"HowToStep","position":3,"name":"Passo 3","text":"Clique em \"Gerar Certidão de Casamento\""},{"@type":"HowToStep","position":4,"name":"Passo 4","text":"Copie a matrícula gerada"}]}),
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[
          { name: 'Início', href: '/' },
          { name: 'Geradores', href: '/geradores' },
          { name: "Certidão de Casamento", href: '/geradores/certidao-casamento' },
        ]} />
        <div className="mb-8">
          <nav className="text-sm text-gray-500 dark:text-gray-400 mb-2">
            <a href="/geradores/certidao" className="hover:text-emerald-600 dark:hover:text-emerald-400">Geradores de Certidão</a>
            <span className="mx-2">/</span>
            <span>Casamento</span>
          </nav>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Gerador de Certidão de Casamento
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Gere números de matrícula de certidão de casamento (Livro B, tipo 2) válidos no padrão de 32 dígitos do CNJ, prontos para uso em testes de software.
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
            Gerar Certidão de Casamento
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
                Apenas para testes de software e desenvolvimento. Os números gerados são matematicamente válidos no formato do CNJ, mas não correspondem a registros reais em nenhum cartório. A falsificação de certidão de casamento é crime previsto no artigo 297 do Código Penal.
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
            <a href="/geradores/certidao-obito" className="text-sm text-emerald-700 dark:text-emerald-300 hover:underline">
              → Gerador de Certidão de Óbito
            </a>
            <a href="/geradores/certidao" className="text-sm text-emerald-700 dark:text-emerald-300 hover:underline">
              → Gerador de todos os tipos
            </a>
          </div>
        </div>

        <div className="mt-10 prose prose-gray dark:prose-invert max-w-none">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            O que é a certidão de casamento?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            A certidão de casamento é o documento oficial que comprova a união civil entre duas pessoas no Brasil. É emitida pelos Cartórios de Registro Civil das Pessoas Naturais e contém os dados dos cônjuges, data e local da celebração, regime de bens adotado, nomes adotados após o casamento, identificação das testemunhas e, eventualmente, averbações posteriores como divórcio, separação, conversão de união estável ou alteração de regime de bens. Depois do casamento, essa certidão substitui a certidão de nascimento como prova de estado civil para a maioria dos atos da vida civil.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            A matrícula de 32 dígitos aplicada ao casamento
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Assim como todas as certidões de registro civil no Brasil, a certidão de casamento possui uma matrícula única de 32 dígitos definida pelo Provimento nº 3/2009 do CNJ. A estrutura é idêntica à da certidão de nascimento, mas o <strong>tipo do livro é 2</strong> (Livro B), marcando o registro como sendo de casamento. O formato completo é <code>CCCCCC.AA.55.YYYY.L.NNNNN.FFF.TTTTTTT-DD</code>:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li><strong>CCCCCC:</strong> Código Nacional da Serventia (CNS) onde o casamento foi registrado</li>
            <li><strong>AA:</strong> código do acervo (01 próprio, 02 incorporado)</li>
            <li><strong>55:</strong> código do Registro Civil das Pessoas Naturais</li>
            <li><strong>YYYY:</strong> ano do registro</li>
            <li><strong>L = 2:</strong> tipo do livro — Livro B, específico para casamento</li>
            <li><strong>15 dígitos:</strong> número do livro (5), da folha (3) e do termo (7)</li>
            <li><strong>2 dígitos finais:</strong> verificadores calculados em módulo 11</li>
          </ul>
          <p className="text-gray-600 dark:text-gray-400">
            Um ponto importante: averbações posteriores (divórcio, separação, alteração de nome, conversão de união estável em casamento) <em>não</em> geram uma nova matrícula. A matrícula original permanece a mesma e as alterações ficam registradas no próprio assento, aparecendo como anotações na certidão atualizada.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Quando desenvolvedores precisam gerar certidões de casamento
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Sistemas que lidam com estado civil e direito de família precisam validar a entrada de matrícula de certidão de casamento em diversos fluxos. Os casos de uso mais comuns envolvem:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li><strong>INSS e previdência:</strong> pedidos de pensão por morte, salário-maternidade para cônjuge e cálculo de período de carência dependem da certidão de casamento</li>
            <li><strong>Inventário e partilha de bens:</strong> cartórios digitais e sistemas jurídicos usam a matrícula como chave de identificação do vínculo conjugal</li>
            <li><strong>Divórcio extrajudicial:</strong> plataformas online para divórcio consensual exigem a matrícula da certidão original</li>
            <li><strong>Declaração conjunta de Imposto de Renda:</strong> sistemas de contabilidade podem armazenar a matrícula para comprovação do vínculo</li>
            <li><strong>Alteração de nome e regime de bens:</strong> sistemas cartoriais usam a matrícula original para registrar averbações</li>
            <li><strong>Cadastros de benefícios corporativos:</strong> RH de empresas grandes validam o estado civil do colaborador via matrícula</li>
            <li><strong>Integração com CRC Nacional:</strong> consultas e validações na Central de Informações do Registro Civil exigem o formato padronizado</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Como usar o gerador
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Selecione se quer o número formatado (com pontos e traço) ou apenas os 32 dígitos, escolha a quantidade de matrículas que precisa, e clique em <strong>Gerar Certidão de Casamento</strong>. Você pode copiar cada resultado individualmente ou usar o botão “Copiar todos” para transferir a lista inteira para a área de transferência. O processamento é 100% no seu navegador — nenhum dado sai do seu dispositivo.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Limites de uso e conformidade legal
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            As matrículas geradas são combinações numéricas fictícias, matematicamente coerentes com o padrão do CNJ. Elas não correspondem a registros reais em cartórios brasileiros. O uso legítimo é restrito a testes de software, ambientes de desenvolvimento, QA, homologação e demonstrações técnicas. Qualquer tentativa de utilizar um número gerado para simular um casamento real, fraudar processos judiciais, obter benefícios previdenciários indevidos ou enganar sistemas em produção configura falsificação de documento público, crime previsto no artigo 297 do Código Penal, com pena de reclusão de 2 a 6 anos e multa. Use a ferramenta com responsabilidade.
          </p>
        </div>
        <FaqList items={FAQ_LD} />
      </div>
    </>
  );
}

'use client';

import { useState, useCallback, useEffect } from 'react';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { FaqList, type FaqLdItem } from '../../components/FaqList';
import { copyText } from '../../lib/clipboard';

function generatePIS(formatted: boolean): string {
  const digits: number[] = [];

  // Generate 10 random digits
  for (let i = 0; i < 10; i++) {
    digits.push(Math.floor(Math.random() * 10));
  }

  // Calculate check digit
  const weights = [3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
  let sum = 0;
  for (let i = 0; i < 10; i++) {
    sum += digits[i] * weights[i];
  }
  const remainder = 11 - (sum % 11);
  digits.push(remainder >= 10 ? 0 : remainder);

  const pis = digits.join('');

  if (formatted) {
    return `${pis.slice(0, 3)}.${pis.slice(3, 8)}.${pis.slice(8, 10)}-${pis.slice(10, 11)}`;
  }
  return pis;
}

// Perguntas do JSON-LD FAQPage — também exibidas na página via <FaqList />.
const FAQ_LD: FaqLdItem[] = [
    {
      '@type': 'Question',
      name: 'O que é o PIS/PASEP?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'O PIS (Programa de Integração Social) e o PASEP (Programa de Formação do Patrimônio do Servidor Público) são programas governamentais que concedem benefícios aos trabalhadores brasileiros. O número PIS/PASEP é um identificador único de 11 dígitos atribuído ao trabalhador no momento do primeiro emprego formal.',
      },
    },
    {
      '@type': 'Question',
      name: 'Como funciona o algoritmo de geração do PIS/PASEP?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'O gerador cria 10 dígitos aleatórios e calcula 1 dígito verificador usando pesos 3,2,9,8,7,6,5,4,3,2 com o algoritmo módulo 11. Se o resultado for 10 ou 11, o dígito verificador é 0.',
      },
    },
    {
      '@type': 'Question',
      name: 'Qual a diferença entre PIS, PASEP e NIT?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'O PIS é para trabalhadores da iniciativa privada (cadastrados na Caixa), o PASEP é para servidores públicos (cadastrados no Banco do Brasil), e o NIT (Número de Identificação do Trabalhador) é para contribuintes individuais e segurados especiais do INSS. Todos possuem o mesmo formato de 11 dígitos.',
      },
    },
    {
      '@type': 'Question',
      name: 'É legal usar um gerador de PIS/PASEP?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sim, desde que seja para fins de teste e desenvolvimento de software. Os números gerados são fictícios e matematicamente válidos. Usar PIS/PASEP falso para obter benefícios indevidos é crime de falsidade ideológica.',
      },
    },
];

export default function GeradorPISPage() {
  // Gerado só no cliente (após a montagem) para evitar divergência de hidratação
  const [results, setResults] = useState<string[]>([]);
  useEffect(() => {
    setResults([generatePIS(true)]);
  }, []);
  const [formatted, setFormatted] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);

  const generate = useCallback(() => {
    const newResults: string[] = [];
    for (let i = 0; i < quantity; i++) {
      newResults.push(generatePIS(formatted));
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
            name: 'Gerador de PIS/PASEP - GeradorFacil',
            url: 'https://geradorfacil.com/geradores/pis-pasep',
            description: 'Gere números de PIS/PASEP válidos para testes e desenvolvimento.',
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
          __html: JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"Como gerar um PIS/PASEP válido","description":"Passo a passo para usar o Gerador de PIS/PASEP.","step":[{"@type":"HowToStep","position":1,"name":"Passo 1","text":"Escolha as opções de formatação"},{"@type":"HowToStep","position":2,"name":"Passo 2","text":"Selecione a quantidade"},{"@type":"HowToStep","position":3,"name":"Passo 3","text":"Clique em \"Gerar\""},{"@type":"HowToStep","position":4,"name":"Passo 4","text":"Copie os números resultantes"}]}),
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[
          { name: 'Início', href: '/' },
          { name: 'Geradores', href: '/geradores' },
          { name: "Gerador de PIS/PASEP", href: '/geradores/pis-pasep' },
        ]} />
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Gerador de PIS/PASEP
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Gere números de PIS/PASEP (NIT) válidos para testes e desenvolvimento de software.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 mt-6">
          {/* Options */}
          <div className="flex flex-wrap gap-6 mb-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formatted}
                onChange={(e) => setFormatted(e.target.checked)}
                className="w-4 h-4 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
              />
              <span className="text-sm text-gray-700 dark:text-gray-300">
                Com formatação (XXX.XXXXX.XX-X)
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
            Gerar PIS/PASEP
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
                {results.map((result, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between bg-gray-50 dark:bg-gray-800 rounded-xl px-4 py-3"
                  >
                    <code className="text-lg font-mono text-gray-900 dark:text-white">
                      {result}
                    </code>
                    <button
                      onClick={() => copyToClipboard(result, index)}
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
                Para fins de teste e desenvolvimento apenas. Os números gerados são matematicamente válidos, mas não correspondem a trabalhadores reais. O uso indevido de PIS/PASEP é crime previsto em lei.
              </p>
            </div>
          </div>
        </div>

        {/* SEO Content */}
        <div className="mt-10 prose prose-gray dark:prose-invert max-w-none">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Como funciona o Gerador de PIS/PASEP?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            O PIS/PASEP é um número de identificação do trabalhador brasileiro composto por 11 dígitos. Nosso gerador cria números fictícios matematicamente válidos, ideais para testes de software e desenvolvimento de sistemas. O número é formado por 10 dígitos aleatórios mais 1 dígito verificador calculado pelo algoritmo módulo 11 com pesos específicos.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            O algoritmo de validação funciona da seguinte forma: cada um dos 10 primeiros dígitos é multiplicado pelos pesos 3, 2, 9, 8, 7, 6, 5, 4, 3 e 2, respectivamente. Os resultados são somados, e o dígito verificador é calculado como 11 menos o resto da divisão por 11. Se o resultado for 10 ou 11, o dígito verificador é definido como 0. Esse mecanismo garante a integridade do número e permite a detecção de erros de digitação.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Para que serve um Gerador de PIS/PASEP?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Desenvolvedores de sistemas de RH, folha de pagamento e gestão de pessoal frequentemente precisam de números de PIS/PASEP válidos para testar seus sistemas. Nosso gerador atende a essa necessidade com rapidez e segurança. Os principais casos de uso incluem:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li><strong>Sistemas de folha de pagamento:</strong> Testar cadastros de funcionários e geração de guias de recolhimento</li>
            <li><strong>Integração com eSocial:</strong> Validar envio de eventos trabalhistas que exigem PIS/NIT</li>
            <li><strong>Sistemas de RH:</strong> Testar módulos de admissão e cadastro de colaboradores</li>
            <li><strong>SEFIP e GFIP:</strong> Testar geração de arquivos para recolhimento do FGTS</li>
            <li><strong>Desenvolvimento de ERPs:</strong> Popular módulos trabalhistas com dados fictícios válidos</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            O que é o PIS/PASEP?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            O PIS (Programa de Integração Social) foi criado em 1970 pela Lei Complementar nº 7 para promover a integração do empregado do setor privado com o desenvolvimento da empresa. Já o PASEP (Programa de Formação do Patrimônio do Servidor Público) foi instituído pela Lei Complementar nº 8, com objetivo semelhante para servidores públicos. Em 1975, os dois programas foram unificados sob a denominação PIS/PASEP, administrados respectivamente pela Caixa Econômica Federal e pelo Banco do Brasil.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            O número PIS/PASEP, também conhecido como NIT (Número de Identificação do Trabalhador), é atribuído ao trabalhador no momento do primeiro emprego formal. Ele é utilizado para identificar o trabalhador nos sistemas da Previdência Social, FGTS, seguro-desemprego e abono salarial. Todo trabalhador com carteira assinada possui um número PIS/PASEP, que permanece o mesmo durante toda a vida profissional. É importante não confundir o PIS/PASEP com o NIS (Número de Identificação Social), que é utilizado para programas sociais como o Bolsa Família.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Segurança e Legalidade
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Os números de PIS/PASEP gerados por esta ferramenta são totalmente fictícios, criados exclusivamente para fins de teste e desenvolvimento de software. Embora sejam matematicamente válidos, eles não estão vinculados a nenhum trabalhador real nos sistemas da Caixa Econômica Federal ou do Banco do Brasil. O uso de PIS/PASEP falso para obter benefícios trabalhistas como abono salarial, seguro-desemprego ou saque do FGTS configura crime de estelionato (artigo 171 do Código Penal) e falsidade ideológica (artigo 299). Esta ferramenta destina-se exclusivamente ao uso legítimo em desenvolvimento de software e testes.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Perguntas Frequentes sobre PIS/PASEP
          </h2>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Qual a diferença entre PIS, PASEP e NIT?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            O PIS é atribuído a trabalhadores da iniciativa privada e é administrado pela Caixa Econômica Federal. O PASEP é para servidores públicos, administrado pelo Banco do Brasil. O NIT (Número de Identificação do Trabalhador) é atribuído a contribuintes individuais, facultativos e segurados especiais do INSS. Todos possuem o mesmo formato de 11 dígitos e utilizam o mesmo algoritmo de validação.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">O PIS/PASEP gerado pode ser usado no eSocial?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Apenas em ambientes de teste e homologação. O eSocial de produção valida o PIS/PASEP contra a base de dados real da Caixa/Banco do Brasil, então números fictícios serão rejeitados. Para testes em ambiente de homologação do eSocial, os números gerados podem ser úteis para validar a estrutura dos eventos.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Como descobrir meu número PIS/PASEP real?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Seu número PIS consta na carteira de trabalho (CTPS), no cartão cidadão da Caixa, ou pode ser consultado pelo aplicativo Meu INSS e pelo site da Caixa Econômica Federal. Servidores públicos podem consultar o PASEP no Banco do Brasil. O número também aparece nos extratos do FGTS e nos comprovantes de rendimentos fornecidos pelo empregador.
          </p>
        </div>
        <FaqList items={FAQ_LD} />
      </div>
    </>
  );
}

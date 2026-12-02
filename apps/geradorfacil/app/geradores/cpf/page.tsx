'use client';

import { useState, useCallback, useEffect } from 'react';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { FaqList, type FaqLdItem } from '../../components/FaqList';
import { copyText } from '../../lib/clipboard';

function generateCPF(formatted: boolean): string {
  const digits: number[] = [];

  // Generate 9 random digits
  for (let i = 0; i < 9; i++) {
    digits.push(Math.floor(Math.random() * 10));
  }

  // Calculate first check digit (digit 10)
  let sum = 0;
  for (let i = 0; i < 9; i++) {
    sum += digits[i] * (10 - i);
  }
  let remainder = sum % 11;
  digits.push(remainder < 2 ? 0 : 11 - remainder);

  // Calculate second check digit (digit 11)
  sum = 0;
  for (let i = 0; i < 10; i++) {
    sum += digits[i] * (11 - i);
  }
  remainder = sum % 11;
  digits.push(remainder < 2 ? 0 : 11 - remainder);

  const cpf = digits.join('');

  if (formatted) {
    return `${cpf.slice(0, 3)}.${cpf.slice(3, 6)}.${cpf.slice(6, 9)}-${cpf.slice(9, 11)}`;
  }
  return cpf;
}

// Perguntas do JSON-LD FAQPage — também exibidas na página via <FaqList />.
const FAQ_LD: FaqLdItem[] = [
    {
      '@type': 'Question',
      name: 'O que é CPF e para que serve?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'CPF (Cadastro de Pessoas Físicas) é um documento emitido pela Receita Federal que identifica contribuintes brasileiros. Ele é composto por 11 dígitos e é exigido em diversas operações como abertura de contas bancárias, compras a prazo e declaração de imposto de renda.',
      },
    },
    {
      '@type': 'Question',
      name: 'Como funciona o algoritmo de geração de CPF?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'O gerador cria 9 dígitos aleatórios e calcula os 2 dígitos verificadores usando o algoritmo módulo 11 da Receita Federal. Isso garante que o número gerado seja matematicamente válido, embora não corresponda a nenhuma pessoa real.',
      },
    },
    {
      '@type': 'Question',
      name: 'É legal usar um gerador de CPF?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sim, desde que seja para fins de teste e desenvolvimento de software. Os CPFs gerados são números fictícios matematicamente válidos. Usar CPF falso para se passar por outra pessoa ou cometer fraudes é crime previsto no Código Penal brasileiro.',
      },
    },
    {
      '@type': 'Question',
      name: 'O CPF gerado pertence a alguma pessoa real?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Os números são gerados de forma totalmente aleatória. Embora sejam matematicamente válidos, não há garantia de que correspondam a um CPF cadastrado na Receita Federal. Por isso, devem ser usados exclusivamente para testes em ambientes de desenvolvimento.',
      },
    },
];

export default function GeradorCPFPage() {
  // Gerado só no cliente (após a montagem) para evitar divergência de hidratação
  const [cpfs, setCpfs] = useState<string[]>([]);
  useEffect(() => {
    setCpfs([generateCPF(true)]);
  }, []);
  const [formatted, setFormatted] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);

  const generate = useCallback(() => {
    const results: string[] = [];
    for (let i = 0; i < quantity; i++) {
      results.push(generateCPF(formatted));
    }
    setCpfs(results);
    setCopiedIndex(null);
    setCopiedAll(false);
  }, [formatted, quantity]);

  const copyToClipboard = useCallback(async (text: string, index: number) => {
    await copyText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 1500);
  }, []);

  const copyAll = useCallback(async () => {
    await copyText(cpfs.join('\n'));
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 1500);
  }, [cpfs]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Gerador de CPF - GeradorFacil',
            url: 'https://geradorfacil.com/geradores/cpf',
            description: 'Gere números de CPF válidos para testes e desenvolvimento.',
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
          __html: JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"Como gerar um CPF válido","description":"Passo a passo para usar o Gerador de CPF.","step":[{"@type":"HowToStep","position":1,"name":"Passo 1","text":"Defina se deseja CPF com ou sem formatação"},{"@type":"HowToStep","position":2,"name":"Passo 2","text":"Escolha a quantidade de CPFs a gerar"},{"@type":"HowToStep","position":3,"name":"Passo 3","text":"Clique em \"Gerar CPF\" para criar os números"},{"@type":"HowToStep","position":4,"name":"Passo 4","text":"Copie o resultado individualmente ou todos de uma vez"}]}),
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[
          { name: 'Início', href: '/' },
          { name: 'Geradores', href: '/geradores' },
          { name: "Gerador de CPF", href: '/geradores/cpf' },
        ]} />
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Gerador de CPF
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Gere números de CPF válidos para testes e desenvolvimento de software.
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
                Com formatação (xxx.xxx.xxx-xx)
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
            Gerar CPF
          </button>

          {/* Results */}
          {cpfs.length > 0 && (
            <div className="mt-6">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                  Resultado{cpfs.length > 1 ? 's' : ''}
                </h2>
                {cpfs.length > 1 && (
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
                {cpfs.map((cpf, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between bg-gray-50 dark:bg-gray-800 rounded-xl px-4 py-3"
                  >
                    <code className="text-lg font-mono text-gray-900 dark:text-white">
                      {cpf}
                    </code>
                    <button
                      onClick={() => copyToClipboard(cpf, index)}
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
                Para fins de teste e desenvolvimento apenas. Os números gerados são matematicamente válidos, mas não correspondem a pessoas reais. O uso indevido de CPF é crime previsto em lei.
              </p>
            </div>
          </div>
        </div>

        {/* SEO Content */}
        <div className="mt-10 prose prose-gray dark:prose-invert max-w-none">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Como funciona o Gerador de CPF?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            O CPF (Cadastro de Pessoas Físicas) é composto por 11 dígitos numéricos. Os primeiros 9 dígitos são gerados aleatoriamente, e os 2 últimos são dígitos verificadores calculados pelo algoritmo módulo 11 da Receita Federal. Nosso gerador implementa esse algoritmo corretamente, garantindo que os números gerados sejam matematicamente válidos.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            O algoritmo funciona da seguinte forma: para calcular o primeiro dígito verificador, cada um dos 9 primeiros dígitos é multiplicado por pesos decrescentes de 10 a 2, os resultados são somados, e o resto da divisão por 11 determina o dígito. Para o segundo verificador, o processo se repete com 10 dígitos e pesos de 11 a 2. Esse sistema de dupla verificação garante alta confiabilidade na detecção de erros de digitação.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Para que serve um Gerador de CPF?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Desenvolvedores de software frequentemente precisam de números de CPF válidos para testar formulários, validações e sistemas que exigem esse dado. Nosso gerador de CPF é a ferramenta ideal para essa finalidade. Os principais casos de uso incluem:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li><strong>Testes de software:</strong> Validar campos de formulário que exigem CPF em ambientes de desenvolvimento e homologação</li>
            <li><strong>QA e testes automatizados:</strong> Popular bancos de dados de teste com dados fictícios realistas</li>
            <li><strong>Desenvolvimento de e-commerce:</strong> Testar fluxos de checkout e cadastro de clientes</li>
            <li><strong>Integração com sistemas da Receita Federal:</strong> Testar comunicação com APIs que validam CPF</li>
            <li><strong>Ensino e educação:</strong> Demonstrar algoritmos de validação de documentos em cursos de programação</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            O que é o CPF?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            O CPF (Cadastro de Pessoas Físicas) é um documento de identificação fiscal emitido pela Receita Federal do Brasil. Criado em 1968, ele substituiu o antigo CIC (Cartão de Identificação do Contribuinte) e se tornou um dos documentos mais importantes para os cidadãos brasileiros. O CPF é exigido em diversas situações do dia a dia, como abertura de contas bancárias, realização de compras a prazo, declaração de imposto de renda, matrícula em instituições de ensino e até para receber atendimento médico pelo SUS.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            O número do CPF é composto por 11 dígitos no formato XXX.XXX.XXX-XX. Os oito primeiros dígitos são o número base, o nono dígito indica a região fiscal de emissão, e os dois últimos são os dígitos verificadores. Desde 2011, o CPF passou a ser emitido junto com a certidão de nascimento, tornando-se um documento atribuído desde o nascimento do cidadão.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Segurança e Legalidade
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            É importante ressaltar que os CPFs gerados por esta ferramenta são números fictícios, criados exclusivamente para fins de teste e desenvolvimento. Embora sejam matematicamente válidos (passam na verificação do algoritmo módulo 11), eles não estão necessariamente vinculados a nenhuma pessoa real no cadastro da Receita Federal. O uso de CPF de terceiros para fins fraudulentos é crime previsto nos artigos 171 (estelionato) e 299 (falsidade ideológica) do Código Penal Brasileiro. Esta ferramenta destina-se exclusivamente ao uso legítimo em desenvolvimento de software e testes.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Perguntas Frequentes sobre CPF
          </h2>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">O CPF gerado pertence a alguma pessoa real?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Os números são gerados de forma totalmente aleatória seguindo o algoritmo de validação. Não há como garantir que o número gerado não coincida com um CPF real, mas a probabilidade é estatisticamente baixa dado o espaço de possibilidades. Por segurança, os CPFs gerados devem ser usados apenas em ambientes de teste.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Posso gerar CPF com estado específico?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Atualmente, nosso gerador cria CPFs com dígitos completamente aleatórios. O nono dígito do CPF indica a região fiscal (0 = RS, 1 = DF/GO/MS/MT/TO, 2 = AC/AM/AP/PA/RO/RR, 3 = CE/MA/PI, 4 = AL/PB/PE/RN, 5 = BA/SE, 6 = MG, 7 = ES/RJ, 8 = SP, 9 = PR/SC), mas como nosso gerador é aleatório, ele pode gerar CPFs de qualquer região.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Como validar se um CPF é verdadeiro?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            A validação matemática verifica apenas se os dígitos verificadores estão corretos. Para confirmar se um CPF está efetivamente cadastrado e ativo na Receita Federal, é necessário consultar o site oficial da Receita Federal do Brasil ou utilizar APIs autorizadas. A validação matemática, por si só, não garante que o CPF pertence a uma pessoa real.
          </p>
        </div>

        <FaqList items={FAQ_LD} />

      </div>
    </>
  );
}

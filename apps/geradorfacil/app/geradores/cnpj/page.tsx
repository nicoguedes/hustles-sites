'use client';

import { useState, useCallback } from 'react';

function generateCNPJ(formatted: boolean): string {
  const digits: number[] = [];

  // Generate 8 random digits for company number
  for (let i = 0; i < 8; i++) {
    digits.push(Math.floor(Math.random() * 10));
  }

  // Branch number (usually 0001)
  digits.push(0, 0, 0, 1);

  // Calculate first check digit (digit 13)
  const weights1 = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
  let sum = 0;
  for (let i = 0; i < 12; i++) {
    sum += digits[i] * weights1[i];
  }
  let remainder = sum % 11;
  digits.push(remainder < 2 ? 0 : 11 - remainder);

  // Calculate second check digit (digit 14)
  const weights2 = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
  sum = 0;
  for (let i = 0; i < 13; i++) {
    sum += digits[i] * weights2[i];
  }
  remainder = sum % 11;
  digits.push(remainder < 2 ? 0 : 11 - remainder);

  const cnpj = digits.join('');

  if (formatted) {
    return `${cnpj.slice(0, 2)}.${cnpj.slice(2, 5)}.${cnpj.slice(5, 8)}/${cnpj.slice(8, 12)}-${cnpj.slice(12, 14)}`;
  }
  return cnpj;
}

export default function GeradorCNPJPage() {
  const [cnpjs, setCnpjs] = useState<string[]>([]);
  const [formatted, setFormatted] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);

  const generate = useCallback(() => {
    const results: string[] = [];
    for (let i = 0; i < quantity; i++) {
      results.push(generateCNPJ(formatted));
    }
    setCnpjs(results);
    setCopiedIndex(null);
    setCopiedAll(false);
  }, [formatted, quantity]);

  const copyToClipboard = useCallback(async (text: string, index: number) => {
    await navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 1500);
  }, []);

  const copyAll = useCallback(async () => {
    await navigator.clipboard.writeText(cnpjs.join('\n'));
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
            mainEntity: [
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
            ],
          }),
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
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
            O CNPJ (Cadastro Nacional da Pessoa Jurídica) é composto por 14 dígitos numéricos. Os primeiros 8 dígitos identificam a empresa, os 4 seguintes identificam a filial (geralmente 0001 para a matriz), e os 2 últimos são dígitos verificadores calculados pelo algoritmo módulo 11 da Receita Federal.
          </p>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Para que serve?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Desenvolvedores de software precisam de números de CNPJ válidos para testar sistemas de cadastro, notas fiscais eletrônicas e outras aplicações que exigem validação de CNPJ.
          </p>
        </div>

      </div>
    </>
  );
}

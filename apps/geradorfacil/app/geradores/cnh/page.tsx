'use client';

import { useState, useCallback, useEffect } from 'react';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { FaqList, type FaqLdItem } from '../../components/FaqList';
import { copyText } from '../../lib/clipboard';

function generateCNH(): string {
  let digits: number[] = [];

  // Gera 9 dígitos base. Descarta bases em que o 1º DV daria resto ≥ 10: nesse caso o
  // algoritmo oficial do Denatran aplica um desconto de 2 no 2º DV, e validadores diferentes
  // tratam isso de forma divergente. Evitando o caso, o número passa em todos eles.
  // Também evita sequências repetidas (ex.: 111111111), rejeitadas pelos validadores.
  do {
    digits = [];
    for (let i = 0; i < 9; i++) {
      digits.push(Math.floor(Math.random() * 10));
    }
  } while (
    digits.every((d) => d === digits[0]) ||
    digits.reduce((acc, d, i) => acc + d * (9 - i), 0) % 11 >= 10
  );

  // First check digit: sum of digits[i] * (9-i) for i=0..8, mod 11
  let sum1 = 0;
  for (let i = 0; i < 9; i++) {
    sum1 += digits[i] * (9 - i);
  }
  const firstCheck = sum1 % 11 >= 10 ? 0 : sum1 % 11;
  digits.push(firstCheck);

  // Second check digit: sum of digits[i] * (1+i) for i=0..8, mod 11
  let sum2 = 0;
  for (let i = 0; i < 9; i++) {
    sum2 += digits[i] * (1 + i);
  }
  const secondCheck = sum2 % 11 >= 10 ? 0 : sum2 % 11;
  digits.push(secondCheck);

  return digits.join('');
}

// Perguntas do JSON-LD FAQPage — também exibidas na página via <FaqList />.
const FAQ_LD: FaqLdItem[] = [
    {
      '@type': 'Question',
      name: 'O que é a CNH e para que serve?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A CNH (Carteira Nacional de Habilitação) é o documento que autoriza o cidadão a conduzir veículos automotores no Brasil. Emitida pelos Detrans estaduais, ela contém dados pessoais, foto, categoria de habilitação e validade.',
      },
    },
    {
      '@type': 'Question',
      name: 'Como funciona o algoritmo de geração de CNH?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'O gerador cria 9 dígitos aleatórios e calcula 2 dígitos verificadores. O primeiro usa pesos decrescentes de 9 a 1, e o segundo usa pesos crescentes de 1 a 9, ambos com módulo 11. Se o resultado for 10 ou mais, o dígito verificador é 0.',
      },
    },
    {
      '@type': 'Question',
      name: 'A CNH gerada pode ser usada como documento?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Não. Os números gerados são fictícios e destinam-se exclusivamente a testes de software. Usar uma CNH falsa é crime previsto no Código de Trânsito Brasileiro e no Código Penal.',
      },
    },
    {
      '@type': 'Question',
      name: 'Quantos dígitos tem o número da CNH?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'O número de registro da CNH possui 11 dígitos: 9 dígitos sequenciais mais 2 dígitos verificadores. Diferentemente do CPF, o número da CNH não possui formatação com pontos ou traços.',
      },
    },
];

export default function GeradorCNHPage() {
  // Gerado só no cliente (após a montagem) para evitar divergência de hidratação
  const [cnhs, setCnhs] = useState<string[]>([]);
  useEffect(() => {
    setCnhs([generateCNH()]);
  }, []);
  const [quantity, setQuantity] = useState(1);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);

  const generate = useCallback(() => {
    const results: string[] = [];
    for (let i = 0; i < quantity; i++) {
      results.push(generateCNH());
    }
    setCnhs(results);
    setCopiedIndex(null);
    setCopiedAll(false);
  }, [quantity]);

  const copyToClipboard = useCallback(async (text: string, index: number) => {
    await copyText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 1500);
  }, []);

  const copyAll = useCallback(async () => {
    await copyText(cnhs.join('\n'));
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 1500);
  }, [cnhs]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Gerador de CNH - GeradorFacil',
            url: 'https://geradorfacil.com/geradores/cnh',
            description: 'Gere números de CNH válidos para testes e desenvolvimento.',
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
          __html: JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"Como gerar uma CNH válida","description":"Passo a passo para usar o Gerador de CNH.","step":[{"@type":"HowToStep","position":1,"name":"Passo 1","text":"Defina as opções desejadas"},{"@type":"HowToStep","position":2,"name":"Passo 2","text":"Selecione a quantidade"},{"@type":"HowToStep","position":3,"name":"Passo 3","text":"Clique em \"Gerar CNH\""},{"@type":"HowToStep","position":4,"name":"Passo 4","text":"Copie os números gerados"}]}),
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[
          { name: 'Início', href: '/' },
          { name: 'Geradores', href: '/geradores' },
          { name: "Gerador de CNH", href: '/geradores/cnh' },
        ]} />
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Gerador de CNH
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Gere números de CNH (Carteira Nacional de Habilitação) válidos para testes e desenvolvimento de software.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 mt-6">
          {/* Options */}
          <div className="flex flex-wrap gap-6 mb-6">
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
            Gerar CNH
          </button>

          {/* Results */}
          {cnhs.length > 0 && (
            <div className="mt-6">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                  Resultado{cnhs.length > 1 ? 's' : ''}
                </h2>
                {cnhs.length > 1 && (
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
                {cnhs.map((cnh, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between bg-gray-50 dark:bg-gray-800 rounded-xl px-4 py-3"
                  >
                    <code className="text-lg font-mono text-gray-900 dark:text-white">
                      {cnh}
                    </code>
                    <button
                      onClick={() => copyToClipboard(cnh, index)}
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
                Para fins de teste e desenvolvimento apenas. Os números gerados são matematicamente válidos, mas não correspondem a habilitações reais. O uso indevido de CNH falsa é crime previsto no Código Penal e no Código de Trânsito Brasileiro.
              </p>
            </div>
          </div>
        </div>

        {/* SEO Content */}
        <div className="mt-10 prose prose-gray dark:prose-invert max-w-none">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Como funciona o Gerador de CNH?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            A CNH (Carteira Nacional de Habilitação) é o documento que comprova a aptidão do cidadão para conduzir veículos automotores em território brasileiro. O número de registro da CNH é composto por 11 dígitos: 9 dígitos base gerados aleatoriamente e 2 dígitos verificadores calculados por algoritmos matemáticos específicos. Nosso gerador implementa corretamente esses algoritmos, produzindo números que passam na validação matemática.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            O cálculo dos dígitos verificadores utiliza dois métodos distintos. O primeiro dígito verificador é obtido multiplicando cada um dos 9 dígitos base por pesos decrescentes de 9 a 1, somando os resultados e calculando o módulo 11. O segundo dígito verificador usa pesos crescentes de 1 a 9 sobre os mesmos 9 dígitos base. Em ambos os casos, se o resultado do módulo for 10 ou superior, o dígito verificador é definido como 0.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Para que serve um Gerador de CNH?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Desenvolvedores e testadores de software frequentemente precisam de números de CNH válidos para testar sistemas de cadastro, validação e integração. Nosso gerador de CNH atende a essa necessidade de forma rápida e confiável. Os principais usos incluem:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li><strong>Testes de sistemas de trânsito:</strong> Validar formulários que exigem número de CNH em aplicações de multas, seguros e locação de veículos</li>
            <li><strong>Desenvolvimento de aplicativos de transporte:</strong> Testar cadastros de motoristas em plataformas como apps de carona e delivery</li>
            <li><strong>QA automatizado:</strong> Popular bases de dados de teste com números de habilitação válidos</li>
            <li><strong>Integração com Detran:</strong> Testar APIs e webservices que validam ou consultam CNH</li>
            <li><strong>Educação em programação:</strong> Ensinar algoritmos de validação de documentos brasileiros</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            O que é a CNH (Carteira Nacional de Habilitação)?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            A Carteira Nacional de Habilitação é o documento oficial que autoriza o cidadão a conduzir veículos automotores no Brasil. Regulamentada pelo Código de Trânsito Brasileiro (CTB), a CNH é emitida pelos Departamentos Estaduais de Trânsito (Detrans) e possui validade em todo o território nacional. Para obter a CNH, o candidato deve ter no mínimo 18 anos, ser alfabetizado, possuir documento de identidade e CPF, e ser aprovado em exames médicos, psicológicos, teóricos e práticos.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            A CNH brasileira possui diferentes categorias, de A a E, que determinam quais tipos de veículos o condutor está autorizado a dirigir. A categoria A é para motocicletas, B para automóveis, C para veículos de carga, D para veículos de passageiros e E para combinações de veículos. Desde 2017, a CNH digital (e-CNH) possui a mesma validade do documento físico e pode ser acessada pelo aplicativo Carteira Digital de Trânsito. O documento também é aceito como identificação civil em todo o Brasil, assim como o RG.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Segurança e Legalidade
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            É imprescindível destacar que os números de CNH gerados por esta ferramenta são fictícios, criados exclusivamente para fins de teste e desenvolvimento de software. Embora os números passem na validação matemática dos dígitos verificadores, eles não correspondem a habilitações reais registradas nos sistemas dos Detrans. A falsificação ou uso de CNH falsa configura crime previsto no artigo 311 do Código de Trânsito Brasileiro e nos artigos 297 e 304 do Código Penal, sujeito a pena de reclusão de 2 a 6 anos. Esta ferramenta é destinada exclusivamente ao uso legítimo em ambientes de desenvolvimento e testes de software.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Perguntas Frequentes sobre CNH
          </h2>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">A CNH gerada pode ser usada como documento real?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Absolutamente não. Os números gerados são fictícios e servem apenas para testes de software. Tentativas de uso como documento real constituem crime e podem resultar em prisão. A CNH gerada passa apenas na validação matemática, mas não está registrada em nenhum sistema do Detran.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Por que a CNH não tem formatação com pontos e traços?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Diferentemente do CPF e CNPJ, o número de registro da CNH é apresentado sem formatação especial, como uma sequência contínua de 11 dígitos. Esse é o padrão adotado pelo Denatran em todo o Brasil. Alguns sistemas podem exibir o número com espaços para facilitar a leitura, mas oficialmente não há separadores.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Qual a diferença entre número de registro e número do espelho da CNH?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            O número de registro é o identificador único do condutor no sistema do Denatran (11 dígitos), enquanto o número do espelho identifica o documento físico impresso. Nosso gerador cria números de registro, que é o campo mais comumente solicitado em formulários e sistemas de cadastro.
          </p>
        </div>
        <FaqList items={FAQ_LD} />
      </div>
    </>
  );
}

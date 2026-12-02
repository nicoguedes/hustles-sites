'use client';

import { useState, useCallback, useEffect } from 'react';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { FaqList, type FaqLdItem } from '../../components/FaqList';
import { copyText } from '../../lib/clipboard';

function generateTituloEleitor(): string {
  const digits: number[] = [];

  // Generate 8 sequential digits (random)
  for (let i = 0; i < 8; i++) {
    digits.push(Math.floor(Math.random() * 10));
  }

  // Generate state code (01-28)
  const stateCode = Math.floor(Math.random() * 28) + 1;
  const stateDigit1 = Math.floor(stateCode / 10);
  const stateDigit2 = stateCode % 10;
  digits.push(stateDigit1);
  digits.push(stateDigit2);

  // First check digit: digits 0-7 with weights 2,3,4,5,6,7,8,9, mod 11
  let sum1 = 0;
  const weights1 = [2, 3, 4, 5, 6, 7, 8, 9];
  for (let i = 0; i < 8; i++) {
    sum1 += digits[i] * weights1[i];
  }
  let firstCheck = sum1 % 11;
  if (firstCheck >= 10) firstCheck = 0;
  // Regra do TSE: para SP (01) e MG (02), resto 0 resulta em dígito 1.
  else if (firstCheck === 0 && (stateCode === 1 || stateCode === 2)) firstCheck = 1;
  digits.push(firstCheck);

  // Second check digit: state code digits + first check with weights 7,8,9, mod 11
  let sum2 = 0;
  const secondDigits = [stateDigit1, stateDigit2, firstCheck];
  const weights2 = [7, 8, 9];
  for (let i = 0; i < 3; i++) {
    sum2 += secondDigits[i] * weights2[i];
  }
  let secondCheck = sum2 % 11;
  if (secondCheck >= 10) secondCheck = 0;
  else if (secondCheck === 0 && (stateCode === 1 || stateCode === 2)) secondCheck = 1;
  digits.push(secondCheck);

  return digits.join('');
}

// Perguntas do JSON-LD FAQPage — também exibidas na página via <FaqList />.
const FAQ_LD: FaqLdItem[] = [
    {
      '@type': 'Question',
      name: 'O que é o Título de Eleitor?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'O Título de Eleitor é o documento que comprova o alistamento eleitoral do cidadão brasileiro. Emitido pela Justiça Eleitoral, ele contém o número de inscrição do eleitor, zona eleitoral, seção e dados pessoais. É obrigatório para maiores de 18 anos e facultativo para jovens de 16 e 17 anos e maiores de 70.',
      },
    },
    {
      '@type': 'Question',
      name: 'Como funciona o algoritmo de geração do Título de Eleitor?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'O número do título possui 12 dígitos: 8 sequenciais, 2 do código do estado (01 a 28) e 2 verificadores. O primeiro dígito verificador é calculado com os 8 primeiros dígitos usando pesos de 2 a 9. O segundo usa o código do estado e o primeiro verificador com pesos 7, 8 e 9.',
      },
    },
    {
      '@type': 'Question',
      name: 'O que significa o código do estado no Título de Eleitor?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Os dígitos 9 e 10 do título identificam o estado de origem do eleitor. Cada estado possui um código de 01 a 28, seguindo a ordem alfabética dos estados mais o exterior (código 29 para brasileiros no exterior).',
      },
    },
    {
      '@type': 'Question',
      name: 'É legal usar um gerador de Título de Eleitor?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sim, desde que seja para fins de teste e desenvolvimento de software. Os números gerados são fictícios e matematicamente válidos. Falsificar título de eleitor é crime eleitoral previsto no Código Eleitoral Brasileiro.',
      },
    },
];

export default function GeradorTituloEleitorPage() {
  // Gerado só no cliente (após a montagem) para evitar divergência de hidratação
  const [results, setResults] = useState<string[]>([]);
  useEffect(() => {
    setResults([generateTituloEleitor()]);
  }, []);
  const [quantity, setQuantity] = useState(1);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);

  const generate = useCallback(() => {
    const newResults: string[] = [];
    for (let i = 0; i < quantity; i++) {
      newResults.push(generateTituloEleitor());
    }
    setResults(newResults);
    setCopiedIndex(null);
    setCopiedAll(false);
  }, [quantity]);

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
            name: 'Gerador de Título de Eleitor - GeradorFacil',
            url: 'https://geradorfacil.com/geradores/titulo-eleitor',
            description: 'Gere números de Título de Eleitor válidos para testes e desenvolvimento.',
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
          __html: JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"Como gerar um título de eleitor válido","description":"Passo a passo para usar o Gerador de Título de Eleitor.","step":[{"@type":"HowToStep","position":1,"name":"Passo 1","text":"Escolha o estado emissor (UF)"},{"@type":"HowToStep","position":2,"name":"Passo 2","text":"Defina a quantidade desejada"},{"@type":"HowToStep","position":3,"name":"Passo 3","text":"Clique em \"Gerar Título\""},{"@type":"HowToStep","position":4,"name":"Passo 4","text":"Copie os números gerados"}]}),
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[
          { name: 'Início', href: '/' },
          { name: 'Geradores', href: '/geradores' },
          { name: "Gerador de Título de Eleitor", href: '/geradores/titulo-eleitor' },
        ]} />
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Gerador de Título de Eleitor
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Gere números de Título de Eleitor válidos para testes e desenvolvimento de software.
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
            Gerar Título de Eleitor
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
                Para fins de teste e desenvolvimento apenas. Os números gerados são matematicamente válidos, mas não correspondem a eleitores reais. A falsificação de título de eleitor é crime eleitoral previsto em lei.
              </p>
            </div>
          </div>
        </div>

        {/* SEO Content */}
        <div className="mt-10 prose prose-gray dark:prose-invert max-w-none">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Como funciona o Gerador de Título de Eleitor?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            O Título de Eleitor é composto por 12 dígitos numéricos com uma estrutura específica. Os primeiros 8 dígitos formam o número sequencial de inscrição, os dígitos 9 e 10 representam o código do estado onde o eleitor foi registrado (de 01 a 28), e os 2 últimos dígitos são verificadores calculados por algoritmos matemáticos. Nosso gerador implementa corretamente esses algoritmos, produzindo números que passam na validação matemática.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            O cálculo dos dígitos verificadores envolve duas etapas. O primeiro dígito verificador é obtido multiplicando os 8 primeiros dígitos pelos pesos 2, 3, 4, 5, 6, 7, 8 e 9, somando os resultados e calculando o módulo 11. O segundo dígito verificador utiliza os 2 dígitos do código do estado e o primeiro dígito verificador, multiplicados pelos pesos 7, 8 e 9, com módulo 11. Em ambos os casos, se o resultado for 10 ou superior, o dígito verificador é definido como 0. Há uma exceção para títulos de São Paulo (01) e Minas Gerais (02): quando o resto é 0, o dígito verificador passa a ser 1.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Para que serve um Gerador de Título de Eleitor?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Profissionais de tecnologia que desenvolvem sistemas eleitorais, cadastros públicos ou aplicações que exigem o número do título de eleitor precisam de dados válidos para testes. Nosso gerador é a ferramenta ideal para essa finalidade. Os principais usos incluem:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li><strong>Sistemas de cadastro eleitoral:</strong> Testar formulários que exigem número de título de eleitor</li>
            <li><strong>Aplicações governamentais:</strong> Validar integrações com sistemas da Justiça Eleitoral</li>
            <li><strong>Concursos públicos:</strong> Testar sistemas de inscrição que pedem título de eleitor</li>
            <li><strong>Cadastros empresariais:</strong> Testar módulos de admissão que coletam documentos dos funcionários</li>
            <li><strong>Educação e pesquisa:</strong> Estudar o algoritmo de validação do título de eleitor</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            O que é o Título de Eleitor?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            O Título de Eleitor é o documento emitido pela Justiça Eleitoral que comprova o alistamento eleitoral do cidadão brasileiro. Ele é obrigatório para brasileiros maiores de 18 anos e facultativo para jovens de 16 e 17 anos, analfabetos e maiores de 70 anos. O documento foi criado pelo Código Eleitoral de 1932 e é essencial para o exercício do voto, um dos pilares da democracia brasileira.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            O título contém informações como nome completo do eleitor, data de nascimento, número de inscrição, zona eleitoral e seção de votação. Com a modernização da Justiça Eleitoral, o e-Título (versão digital do título de eleitor) pode ser acessado pelo aplicativo oficial e substitui o documento físico em diversas situações, incluindo a votação, desde que o eleitor tenha cadastrado a biometria. Além de ser usado nas eleições, o título de eleitor é exigido em concursos públicos, emissão de passaporte e para obter certidões na Justiça Eleitoral.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Códigos dos Estados no Título de Eleitor
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Os dígitos 9 e 10 do título de eleitor indicam o estado onde o eleitor realizou seu alistamento. Os códigos seguem a ordem: 01 - São Paulo, 02 - Minas Gerais, 03 - Rio de Janeiro, 04 - Bahia, 05 - Rio Grande do Sul, 06 - Paraná, 07 - Ceará, 08 - Pernambuco, 09 - Santa Catarina, 10 - Goiás, 11 - Maranhão, 12 - Pará, 13 - Paraíba, 14 - Espírito Santo, 15 - Piauí, 16 - Rio Grande do Norte, 17 - Alagoas, 18 - Mato Grosso, 19 - Mato Grosso do Sul, 20 - Distrito Federal, 21 - Sergipe, 22 - Amazonas, 23 - Rondônia, 24 - Acre, 25 - Amapá, 26 - Roraima, 27 - Tocantins e 28 - Exterior (para brasileiros que votam no exterior).
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Segurança e Legalidade
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Os números de Título de Eleitor gerados por esta ferramenta são totalmente fictícios, destinados exclusivamente a testes e desenvolvimento de software. Embora sejam matematicamente válidos, não correspondem a inscrições reais na Justiça Eleitoral. A falsificação ou uso indevido de título de eleitor é crime eleitoral previsto nos artigos 348 e 349 do Código Eleitoral (Lei nº 4.737/1965), sujeito a pena de reclusão. Esta ferramenta é destinada exclusivamente ao uso legítimo em ambientes de desenvolvimento.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Perguntas Frequentes sobre Título de Eleitor
          </h2>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">O título gerado pode ser usado para votar?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Absolutamente não. Os números gerados são fictícios e servem apenas para testes de software. Tentativas de fraude eleitoral são crimes graves com penas previstas no Código Eleitoral. A Justiça Eleitoral possui sistemas robustos de verificação que identificam facilmente números falsos.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Por que o título não tem formatação com pontos e traços?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            O número de inscrição do Título de Eleitor é oficialmente apresentado como uma sequência contínua de 12 dígitos, sem separadores. Alguns sistemas podem agrupar os dígitos em blocos (XXXX XXXX XXXX) para facilitar a leitura, mas o formato oficial não utiliza pontos, traços ou barras.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Como descobrir meu título de eleitor real?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Você pode consultar seu número de título de eleitor pelo aplicativo e-Título, no site do TSE (Tribunal Superior Eleitoral) ou presencialmente em qualquer cartório eleitoral. Basta informar seus dados pessoais como nome completo, data de nascimento e nome da mãe para realizar a consulta.
          </p>
        </div>
        <FaqList items={FAQ_LD} />
      </div>
    </>
  );
}

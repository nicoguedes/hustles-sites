'use client';

import { useState, useCallback, useEffect } from 'react';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { FaqList, type FaqLdItem } from '../../components/FaqList';
import { copyText } from '../../lib/clipboard';

function generateRENAVAM(): string {
  const digits: number[] = [];

  // Generate 10 random digits
  for (let i = 0; i < 10; i++) {
    digits.push(Math.floor(Math.random() * 10));
  }

  // Calculate check digit
  // Weights: 3,2,9,8,7,6,5,4,3,2 applied to digits 0-9
  const weights = [3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
  let sum = 0;
  for (let i = 0; i < 10; i++) {
    sum += digits[i] * weights[i];
  }
  let check = (sum * 10) % 11;
  if (check === 10) check = 0;
  digits.push(check);

  return digits.join('');
}

// Perguntas do JSON-LD FAQPage — também exibidas na página via <FaqList />.
const FAQ_LD: FaqLdItem[] = [
    {
      '@type': 'Question',
      name: 'O que é o RENAVAM?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'O RENAVAM (Registro Nacional de Veículos Automotores) é o número de identificação único atribuído a cada veículo registrado no Brasil. Composto por 11 dígitos, ele acompanha o veículo durante toda a sua vida útil, independentemente de mudanças de proprietário ou estado.',
      },
    },
    {
      '@type': 'Question',
      name: 'Como funciona o algoritmo de geração do RENAVAM?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'O gerador cria 10 dígitos aleatórios e calcula 1 dígito verificador. Os dígitos são multiplicados pelos pesos 3,2,9,8,7,6,5,4,3,2, a soma é multiplicada por 10 e o módulo 11 é calculado. Se o resultado for 10, o dígito verificador é 0.',
      },
    },
    {
      '@type': 'Question',
      name: 'Onde encontro o RENAVAM do meu veículo?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'O número do RENAVAM pode ser encontrado no CRLV (Certificado de Registro e Licenciamento de Veículo), no CRV (Certificado de Registro de Veículo) e também pode ser consultado pelo aplicativo Carteira Digital de Trânsito ou no site do Detran do seu estado.',
      },
    },
    {
      '@type': 'Question',
      name: 'É legal usar um gerador de RENAVAM?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sim, desde que seja para fins de teste e desenvolvimento de software. Os números gerados são fictícios e matematicamente válidos. Usar RENAVAM falso para cometer fraudes é crime previsto no Código Penal e no Código de Trânsito Brasileiro.',
      },
    },
];

export default function GeradorRENAVAMPage() {
  // Gerado só no cliente (após a montagem) para evitar divergência de hidratação
  const [results, setResults] = useState<string[]>([]);
  useEffect(() => {
    setResults([generateRENAVAM()]);
  }, []);
  const [quantity, setQuantity] = useState(1);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);

  const generate = useCallback(() => {
    const newResults: string[] = [];
    for (let i = 0; i < quantity; i++) {
      newResults.push(generateRENAVAM());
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
            name: 'Gerador de RENAVAM - GeradorFacil',
            url: 'https://geradorfacil.com/geradores/renavam',
            description: 'Gere números de RENAVAM válidos para testes e desenvolvimento.',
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
          __html: JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"Como gerar um RENAVAM válido","description":"Passo a passo para usar o Gerador de RENAVAM.","step":[{"@type":"HowToStep","position":1,"name":"Passo 1","text":"Defina a quantidade de RENAVAMs"},{"@type":"HowToStep","position":2,"name":"Passo 2","text":"Clique em \"Gerar RENAVAM\""},{"@type":"HowToStep","position":3,"name":"Passo 3","text":"Visualize os números de 11 dígitos gerados"},{"@type":"HowToStep","position":4,"name":"Passo 4","text":"Copie os números individualmente ou todos de uma vez"}]}),
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[
          { name: 'Início', href: '/' },
          { name: 'Geradores', href: '/geradores' },
          { name: "Gerador de RENAVAM", href: '/geradores/renavam' },
        ]} />
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Gerador de RENAVAM
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Gere números de RENAVAM (Registro Nacional de Veículos Automotores) válidos para testes e desenvolvimento de software.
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
            Gerar RENAVAM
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
                Para fins de teste e desenvolvimento apenas. Os números gerados são matematicamente válidos, mas não correspondem a veículos reais. O uso indevido de RENAVAM falso é crime previsto no Código Penal e no Código de Trânsito Brasileiro.
              </p>
            </div>
          </div>
        </div>

        {/* SEO Content */}
        <div className="mt-10 prose prose-gray dark:prose-invert max-w-none">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Como funciona o Gerador de RENAVAM?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            O RENAVAM (Registro Nacional de Veículos Automotores) é o número de identificação único atribuído a cada veículo registrado no Brasil. Composto por 11 dígitos, ele funciona como o &quot;CPF do veículo&quot;, acompanhando-o durante toda a sua vida útil. Nosso gerador cria números de RENAVAM fictícios e matematicamente válidos, ideais para testes de software e desenvolvimento de sistemas automotivos.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            O algoritmo de validação funciona multiplicando os 10 primeiros dígitos pelos pesos 3, 2, 9, 8, 7, 6, 5, 4, 3 e 2. A soma dos produtos é multiplicada por 10, e o módulo 11 do resultado determina o dígito verificador. Se o resultado for 10, o dígito verificador é definido como 0. Esse mecanismo garante a integridade do número e permite a detecção de erros de digitação em sistemas de consulta veicular.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Para que serve um Gerador de RENAVAM?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Profissionais que desenvolvem sistemas automotivos, de seguros, locação de veículos ou integração com Detrans precisam de números de RENAVAM válidos para testar suas aplicações. Nosso gerador atende a essa necessidade com rapidez e confiabilidade. Os principais casos de uso incluem:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li><strong>Sistemas de seguradoras:</strong> Testar cotações, apólices e consultas de veículos por RENAVAM</li>
            <li><strong>Locadoras de veículos:</strong> Validar cadastros de frotas e contratos de locação</li>
            <li><strong>Aplicativos de trânsito:</strong> Testar consultas de multas, IPVA e licenciamento</li>
            <li><strong>Integração com Detran:</strong> Testar APIs e webservices de consulta veicular</li>
            <li><strong>Concessionárias:</strong> Testar sistemas de venda e transferência de veículos</li>
            <li><strong>Despachantes digitais:</strong> Validar plataformas de documentação veicular</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            O que é o RENAVAM?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            O RENAVAM foi criado em 1990 pela Lei nº 8.054 e regulamentado pelo Denatran (Departamento Nacional de Trânsito) como forma de unificar o registro de veículos em todo o território nacional. Antes do RENAVAM, cada estado possuía seu próprio sistema de registro, o que dificultava o controle e a fiscalização. Com a implementação do registro nacional, cada veículo passou a ter um número único de 11 dígitos que o identifica independentemente de transferências de propriedade ou mudanças de estado.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            O número do RENAVAM é atribuído no momento do primeiro registro do veículo (quando ele é emplacado pela primeira vez) e permanece o mesmo durante toda a existência do veículo, mesmo após diversas vendas e transferências. Ele é essencial para consultar débitos do veículo (multas, IPVA, licenciamento), realizar transferências de propriedade, contratar seguros e em qualquer transação que envolva a identificação do veículo junto aos órgãos de trânsito. O RENAVAM pode ser encontrado no CRLV (Certificado de Registro e Licenciamento de Veículo), no CRV (Certificado de Registro de Veículo) e no aplicativo Carteira Digital de Trânsito.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            RENAVAM e Documentos Veiculares
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            O RENAVAM está diretamente ligado a dois documentos veiculares principais. O CRV (Certificado de Registro de Veículo) é o documento que comprova a propriedade e é utilizado na transferência do veículo. Já o CRLV (Certificado de Registro e Licenciamento de Veículo) comprova o licenciamento anual e deve ser portado obrigatoriamente pelo condutor. Ambos os documentos contêm o número do RENAVAM e podem ser acessados digitalmente pelo aplicativo Carteira Digital de Trânsito, disponível para Android e iOS.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Segurança e Legalidade
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Os números de RENAVAM gerados por esta ferramenta são totalmente fictícios, criados exclusivamente para fins de teste e desenvolvimento de software. Embora sejam matematicamente válidos, não correspondem a veículos reais registrados no sistema do Denatran. O uso de RENAVAM falso para cometer fraudes, como clonagem de veículos ou adulteração de documentos, é crime grave previsto nos artigos 311 (adulteração de sinal identificador de veículo) e 312 (uso de documento falso) do Código de Trânsito Brasileiro, além dos artigos 297 e 304 do Código Penal, sujeito a pena de reclusão. Esta ferramenta destina-se exclusivamente ao uso legítimo em desenvolvimento de software e testes.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Perguntas Frequentes sobre RENAVAM
          </h2>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">O RENAVAM muda quando o veículo é vendido?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Não. O número do RENAVAM é atribuído ao veículo no momento do primeiro registro e permanece o mesmo durante toda a vida útil do veículo, independentemente de quantas vezes ele for vendido ou transferido. O que muda nas transferências são os dados do proprietário vinculados ao RENAVAM, não o número em si.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Onde encontro o RENAVAM do meu veículo?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            O número do RENAVAM está impresso no CRLV (documento de licenciamento anual) e no CRV (documento de propriedade). Também pode ser consultado pelo aplicativo Carteira Digital de Trânsito, no site do Detran do seu estado, ou em guias de pagamento de IPVA e multas. Em veículos mais novos, o RENAVAM consta na nota fiscal de compra emitida pela concessionária.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Qual a diferença entre RENAVAM e placa do veículo?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            O RENAVAM é um número nacional fixo de 11 dígitos que identifica o veículo no sistema do Denatran. A placa é a identificação visual externa do veículo, composta por letras e números no formato Mercosul (ABC1D23). A placa pode mudar (por exemplo, quando o veículo é transferido entre estados), mas o RENAVAM permanece sempre o mesmo. Ambos são essenciais para identificação, mas o RENAVAM é o identificador oficial nos sistemas informatizados.
          </p>
        </div>
        <FaqList items={FAQ_LD} />
      </div>
    </>
  );
}

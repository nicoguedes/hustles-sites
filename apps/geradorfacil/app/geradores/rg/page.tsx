'use client';

import { useState, useCallback, useEffect } from 'react';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { FaqList, type FaqLdItem } from '../../components/FaqList';
import { copyText } from '../../lib/clipboard';

function generateRG(formatted: boolean): string {
  const digits: number[] = [];

  // Generate 8 random digits
  for (let i = 0; i < 8; i++) {
    digits.push(Math.floor(Math.random() * 10));
  }

  // Calculate check digit using modulo 11 with weights 2,3,4,5,6,7,8,9
  let sum = 0;
  const weights = [2, 3, 4, 5, 6, 7, 8, 9];
  for (let i = 0; i < 8; i++) {
    sum += digits[i] * weights[i];
  }
  // Padrão SSP-SP: DV = 11 − (soma mod 11); resultado 10 → "X", 11 → 0.
  // Validação equivalente: soma + DV × 100 ≡ 0 (mod 11).
  const dv = 11 - (sum % 11);
  const checkDigit = dv === 11 ? '0' : dv === 10 ? 'X' : String(dv);

  const rg = digits.join('') + checkDigit;

  if (formatted) {
    return `${rg.slice(0, 2)}.${rg.slice(2, 5)}.${rg.slice(5, 8)}-${rg.slice(8, 9)}`;
  }
  return rg;
}

// Perguntas do JSON-LD FAQPage — também exibidas na página via <FaqList />.
const FAQ_LD: FaqLdItem[] = [
    {
      '@type': 'Question',
      name: 'O que é o RG e para que serve?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'O RG (Registro Geral) é a carteira de identidade brasileira, emitida pelas Secretarias de Segurança Pública de cada estado. É um dos principais documentos de identificação civil no Brasil, contendo dados pessoais, foto e impressão digital do portador.',
      },
    },
    {
      '@type': 'Question',
      name: 'Como funciona o algoritmo de geração de RG?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'O gerador cria 8 dígitos aleatórios e calcula 1 dígito verificador usando o algoritmo módulo 11 com pesos de 2 a 9. Isso garante que o número gerado seja matematicamente válido, embora não corresponda a nenhuma pessoa real.',
      },
    },
    {
      '@type': 'Question',
      name: 'O formato do RG é o mesmo em todos os estados?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Não. Cada estado brasileiro possui seu próprio formato de RG, com diferentes quantidades de dígitos e órgãos emissores. Nosso gerador usa o formato mais comum de 9 dígitos (XX.XXX.XXX-X), que é amplamente utilizado para testes de software.',
      },
    },
    {
      '@type': 'Question',
      name: 'É legal usar um gerador de RG?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sim, desde que seja para fins de teste e desenvolvimento de software. Os RGs gerados são números fictícios matematicamente válidos. Usar RG falso para se passar por outra pessoa ou cometer fraudes é crime previsto no Código Penal brasileiro.',
      },
    },
];

export default function GeradorRGPage() {
  // Gerado só no cliente (após a montagem) para evitar divergência de hidratação
  const [rgs, setRgs] = useState<string[]>([]);
  useEffect(() => {
    setRgs([generateRG(true)]);
  }, []);
  const [formatted, setFormatted] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);

  const generate = useCallback(() => {
    const results: string[] = [];
    for (let i = 0; i < quantity; i++) {
      results.push(generateRG(formatted));
    }
    setRgs(results);
    setCopiedIndex(null);
    setCopiedAll(false);
  }, [formatted, quantity]);

  const copyToClipboard = useCallback(async (text: string, index: number) => {
    await copyText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 1500);
  }, []);

  const copyAll = useCallback(async () => {
    await copyText(rgs.join('\n'));
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 1500);
  }, [rgs]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Gerador de RG - GeradorFacil',
            url: 'https://geradorfacil.com/geradores/rg',
            description: 'Gere números de RG válidos para testes e desenvolvimento.',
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
          __html: JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"Como gerar um RG válido","description":"Passo a passo para usar o Gerador de RG.","step":[{"@type":"HowToStep","position":1,"name":"Passo 1","text":"Escolha o formato desejado"},{"@type":"HowToStep","position":2,"name":"Passo 2","text":"Selecione a quantidade"},{"@type":"HowToStep","position":3,"name":"Passo 3","text":"Clique em \"Gerar RG\""},{"@type":"HowToStep","position":4,"name":"Passo 4","text":"Copie os resultados gerados"}]}),
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[
          { name: 'Início', href: '/' },
          { name: 'Geradores', href: '/geradores' },
          { name: "Gerador de RG", href: '/geradores/rg' },
        ]} />
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Gerador de RG
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Gere números de RG (Registro Geral) válidos para testes e desenvolvimento de software.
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
                Com formatação (XX.XXX.XXX-X)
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
            Gerar RG
          </button>

          {/* Results */}
          {rgs.length > 0 && (
            <div className="mt-6">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                  Resultado{rgs.length > 1 ? 's' : ''}
                </h2>
                {rgs.length > 1 && (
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
                {rgs.map((rg, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between bg-gray-50 dark:bg-gray-800 rounded-xl px-4 py-3"
                  >
                    <code className="text-lg font-mono text-gray-900 dark:text-white">
                      {rg}
                    </code>
                    <button
                      onClick={() => copyToClipboard(rg, index)}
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
                Para fins de teste e desenvolvimento apenas. Os números gerados são matematicamente válidos, mas não correspondem a pessoas reais. O uso indevido de documentos falsos é crime previsto em lei.
              </p>
            </div>
          </div>
        </div>

        {/* SEO Content */}
        <div className="mt-10 prose prose-gray dark:prose-invert max-w-none">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Como funciona o Gerador de RG?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            O RG (Registro Geral), também conhecido como carteira de identidade, é o principal documento de identificação civil no Brasil. Nosso gerador de RG cria números fictícios matematicamente válidos, ideais para uso em testes de software e desenvolvimento de sistemas. O número é composto por 9 dígitos: 8 dígitos aleatórios mais 1 dígito verificador calculado pelo algoritmo módulo 11.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            O algoritmo de validação funciona da seguinte forma: cada um dos 8 primeiros dígitos é multiplicado por pesos crescentes de 2 a 9. Os resultados são somados e o dígito verificador é 11 menos o resto da divisão da soma por 11 (padrão da SSP-SP). Quando o resultado é 10, o dígito verificador é a letra X; quando é 11, é 0. Esse mecanismo de verificação permite detectar erros de digitação e garantir a integridade do número.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Para que serve um Gerador de RG?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Profissionais de tecnologia precisam frequentemente de números de RG válidos para testar formulários, validações e sistemas que exigem esse documento. Nosso gerador de RG é a ferramenta perfeita para essa finalidade. Os principais casos de uso incluem:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li><strong>Testes de software:</strong> Validar campos de formulário que exigem RG em ambientes de desenvolvimento e homologação</li>
            <li><strong>QA e testes automatizados:</strong> Popular bancos de dados de teste com dados fictícios realistas</li>
            <li><strong>Desenvolvimento de sistemas governamentais:</strong> Testar integrações que exigem documentos de identidade</li>
            <li><strong>Prototipagem:</strong> Criar mockups e protótipos com dados que parecem reais</li>
            <li><strong>Ensino e educação:</strong> Demonstrar algoritmos de validação de documentos em cursos de programação</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            O que é o RG (Registro Geral)?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            O Registro Geral, popularmente conhecido como RG ou carteira de identidade, é o documento de identificação civil mais utilizado no Brasil. Ele é emitido pelas Secretarias de Segurança Pública (SSP) de cada estado e contém informações essenciais como nome completo, filiação, data de nascimento, naturalidade, foto e impressão digital do portador. O documento também inclui o número de CPF desde as versões mais recentes.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            Cada estado brasileiro possui sua própria numeração e formato de RG, o que significa que não existe um padrão único nacional. Em 2022, o governo federal lançou a nova Carteira de Identidade Nacional (CIN), que utiliza o CPF como número único de identificação, visando unificar o sistema. No entanto, os RGs antigos continuam válidos e são amplamente utilizados em todo o país. O RG é exigido em diversas situações, como abertura de contas bancárias, matrícula em instituições de ensino, concursos públicos e viagens nacionais.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Segurança e Legalidade
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            É fundamental ressaltar que os números de RG gerados por esta ferramenta são totalmente fictícios, criados exclusivamente para fins de teste e desenvolvimento de software. Embora sejam matematicamente válidos segundo o algoritmo de verificação, eles não correspondem a documentos reais emitidos por qualquer Secretaria de Segurança Pública. A falsificação ou uso indevido de documentos de identidade é crime previsto nos artigos 297 (falsificação de documento público) e 304 (uso de documento falso) do Código Penal Brasileiro, sujeito a pena de reclusão. Esta ferramenta destina-se exclusivamente ao uso legítimo em desenvolvimento de software, testes e educação.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Perguntas Frequentes sobre RG
          </h2>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">O RG gerado pertence a alguma pessoa real?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Os números são gerados de forma totalmente aleatória seguindo o algoritmo de validação. Como cada estado possui sua própria numeração, não há vinculação direta com registros reais. Mesmo assim, por segurança, os RGs gerados devem ser usados apenas em ambientes de teste e desenvolvimento.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">O formato de RG é igual em todos os estados?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Não. Cada estado brasileiro possui seu próprio formato e numeração de RG. Nosso gerador utiliza o formato mais comum de 9 dígitos (XX.XXX.XXX-X), que é amplamente aceito em sistemas de teste. Alguns estados utilizam formatos diferentes, com mais ou menos dígitos, ou com letras no final.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Qual a diferença entre RG e a nova CIN?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            A Carteira de Identidade Nacional (CIN) é o novo documento de identificação que utiliza o CPF como número único. Diferentemente do RG, que varia por estado, a CIN possui um formato padronizado em todo o território nacional. A transição está em andamento, mas os RGs antigos continuam válidos por prazo indeterminado.
          </p>
        </div>
        <FaqList items={FAQ_LD} />
      </div>
    </>
  );
}

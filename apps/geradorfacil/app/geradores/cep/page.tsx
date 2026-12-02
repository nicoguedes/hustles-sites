'use client';

import { useState, useCallback, useEffect } from 'react';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { FaqList, type FaqLdItem } from '../../components/FaqList';
import { copyText } from '../../lib/clipboard';

const regioes: Record<string, string> = {
  '0': 'São Paulo (Grande SP)',
  '1': 'São Paulo (Interior)',
  '2': 'Rio de Janeiro / Espírito Santo',
  '3': 'Minas Gerais',
  '4': 'Bahia / Sergipe',
  '5': 'Pernambuco / Alagoas / Paraíba / Rio Grande do Norte',
  '6': 'Ceará / Piauí / Maranhão / Pará / Amazonas / Acre / Amapá / Roraima',
  '7': 'Goiás / Tocantins / Distrito Federal / Mato Grosso / Mato Grosso do Sul / Rondônia',
  '8': 'Paraná / Santa Catarina',
  '9': 'Rio Grande do Sul',
};

function generateCEP(formatted: boolean, region?: string): { cep: string; regiao: string } {
  const digits: number[] = [];

  // First digit determines region
  if (region && region !== 'random') {
    digits.push(parseInt(region));
  } else {
    digits.push(Math.floor(Math.random() * 10));
  }

  // Generate remaining 7 digits
  for (let i = 0; i < 7; i++) {
    digits.push(Math.floor(Math.random() * 10));
  }

  const cepStr = digits.join('');
  const regiao = regioes[digits[0].toString()] || 'Desconhecida';

  if (formatted) {
    return { cep: `${cepStr.slice(0, 5)}-${cepStr.slice(5)}`, regiao };
  }
  return { cep: cepStr, regiao };
}

// Perguntas do JSON-LD FAQPage — também exibidas na página via <FaqList />.
const FAQ_LD: FaqLdItem[] = [
    {
      '@type': 'Question',
      name: 'O que é CEP?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'CEP (Código de Endereçamento Postal) é o sistema de códigos postais brasileiro, criado em 1972 pelos Correios. Ele possui 8 dígitos no formato XXXXX-XXX e é usado para identificar logradouros, bairros e localidades em todo o Brasil.',
      },
    },
    {
      '@type': 'Question',
      name: 'O CEP gerado corresponde a um endereço real?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Não necessariamente. Os CEPs são gerados aleatoriamente no formato correto. O primeiro dígito indica a região do Brasil, mas os demais dígitos são aleatórios e podem não corresponder a um logradouro real.',
      },
    },
    {
      '@type': 'Question',
      name: 'Como funciona a distribuição de CEPs por região?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'O primeiro dígito do CEP indica a região: 0-1 = São Paulo, 2 = Rio de Janeiro e Espírito Santo, 3 = Minas Gerais, 4 = Bahia e Sergipe, 5 = Pernambuco e estados vizinhos, 6 = Ceará e Norte, 7 = Centro-Oeste, 8 = Paraná e Santa Catarina, 9 = Rio Grande do Sul.',
      },
    },
    {
      '@type': 'Question',
      name: 'Para que serve um gerador de CEP?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Desenvolvedores usam geradores de CEP para testar formulários de endereço, validações de campos e integrações com APIs de consulta de CEP em ambientes de desenvolvimento e homologação.',
      },
    },
];

export default function GeradorCEPPage() {
  const [region, setRegion] = useState('random');
  const [formatted, setFormatted] = useState(true);
  const [quantity, setQuantity] = useState(1);
  // Gerado só no cliente (após a montagem) para evitar divergência de hidratação
  const [results, setResults] = useState<{ cep: string; regiao: string }[]>([]);
  useEffect(() => {
    setResults([generateCEP(true)]);
  }, []);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);

  const generate = useCallback(() => {
    const items: { cep: string; regiao: string }[] = [];
    for (let i = 0; i < quantity; i++) {
      items.push(generateCEP(formatted, region));
    }
    setResults(items);
    setCopiedIndex(null);
    setCopiedAll(false);
  }, [formatted, quantity, region]);

  const copyToClipboard = useCallback(async (text: string, index: number) => {
    await copyText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 1500);
  }, []);

  const copyAll = useCallback(async () => {
    await copyText(results.map(r => r.cep).join('\n'));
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
            name: 'Gerador de CEP - GeradorFacil',
            url: 'https://geradorfacil.com/geradores/cep',
            description: 'Gere números de CEP válidos para testes e desenvolvimento.',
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
          __html: JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"Como gerar um CEP válido","description":"Passo a passo para usar o Gerador de CEP.","step":[{"@type":"HowToStep","position":1,"name":"Passo 1","text":"Escolha a região ou estado, se aplicável"},{"@type":"HowToStep","position":2,"name":"Passo 2","text":"Defina a quantidade"},{"@type":"HowToStep","position":3,"name":"Passo 3","text":"Clique em \"Gerar CEP\""},{"@type":"HowToStep","position":4,"name":"Passo 4","text":"Copie o CEP gerado"}]}),
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[
          { name: 'Início', href: '/' },
          { name: 'Geradores', href: '/geradores' },
          { name: "Gerador de CEP", href: '/geradores/cep' },
        ]} />
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Gerador de CEP
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Gere números de CEP (Código de Endereçamento Postal) para testes e desenvolvimento de software.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 mt-6">
          {/* Options */}
          <div className="flex flex-wrap gap-6 mb-6">
            <div className="flex items-center gap-2">
              <label className="text-sm text-gray-700 dark:text-gray-300">
                Região:
              </label>
              <select
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-sm px-3 py-1.5 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              >
                <option value="random">Aleatória</option>
                {Object.entries(regioes).map(([digit, name]) => (
                  <option key={digit} value={digit}>{digit} - {name}</option>
                ))}
              </select>
            </div>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formatted}
                onChange={(e) => setFormatted(e.target.checked)}
                className="w-4 h-4 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
              />
              <span className="text-sm text-gray-700 dark:text-gray-300">
                Com formatação (xxxxx-xxx)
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
            Gerar CEP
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
                    <div>
                      <code className="text-lg font-mono text-gray-900 dark:text-white">
                        {result.cep}
                      </code>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                        {result.regiao}
                      </p>
                    </div>
                    <button
                      onClick={() => copyToClipboard(result.cep, index)}
                      className="ml-4 p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                      title="Copiar"
                    >
                      {copiedIndex === index ? (
                        <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                Para fins de teste e desenvolvimento apenas. Os CEPs gerados podem não corresponder a endereços reais. Use a API dos Correios (ViaCEP) para consultar CEPs válidos.
              </p>
            </div>
          </div>
        </div>

        {/* SEO Content */}
        <div className="mt-10 prose prose-gray dark:prose-invert max-w-none">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Como funciona o Gerador de CEP?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            O CEP (Código de Endereçamento Postal) é um sistema de código postal composto por 8 dígitos no formato XXXXX-XXX, criado em 1972 pela Empresa Brasileira de Correios e Telégrafos (ECT). Nosso gerador cria números de CEP aleatórios no formato correto, permitindo que você filtre por região através do primeiro dígito. O primeiro dígito do CEP indica a macrorregião postal, que corresponde aproximadamente a divisões geográficas do Brasil.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            A estrutura do CEP brasileiro segue uma lógica hierárquica: o primeiro dígito indica a região, os três primeiros dígitos identificam a sub-região ou cidade, o quinto dígito identifica o setor ou bairro, e os três últimos dígitos identificam o logradouro ou faixa de CEPs de uma localidade. Essa organização permite que os Correios encaminhem correspondências de forma eficiente para todo o território nacional.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Regiões do CEP Brasileiro
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            O sistema de CEP divide o Brasil em 10 regiões postais, identificadas pelo primeiro dígito:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li><strong>0 — Grande São Paulo:</strong> Abrange a capital paulista e região metropolitana</li>
            <li><strong>1 — Interior de São Paulo:</strong> Cidades do interior paulista como Campinas, Ribeirão Preto e Santos</li>
            <li><strong>2 — Rio de Janeiro e Espírito Santo:</strong> Inclui a capital fluminense e todo o ES</li>
            <li><strong>3 — Minas Gerais:</strong> Todo o estado mineiro, de BH ao interior</li>
            <li><strong>4 — Bahia e Sergipe:</strong> Os dois estados nordestinos do litoral leste</li>
            <li><strong>5 — Pernambuco, Alagoas, Paraíba e Rio Grande do Norte:</strong> Região Nordeste oriental</li>
            <li><strong>6 — Ceará, Piauí, Maranhão e parte do Norte:</strong> Nordeste ocidental e Norte</li>
            <li><strong>7 — Centro-Oeste:</strong> Goiás, Tocantins, DF, Mato Grosso, Mato Grosso do Sul e estados do Norte</li>
            <li><strong>8 — Paraná e Santa Catarina:</strong> Dois estados do Sul</li>
            <li><strong>9 — Rio Grande do Sul:</strong> O estado mais meridional do Brasil</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Para que serve um Gerador de CEP?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Desenvolvedores de software usam geradores de CEP para diversas finalidades em ambientes de teste e desenvolvimento:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li><strong>Testes de formulários:</strong> Validar campos de endereço em cadastros, checkouts e formulários de contato</li>
            <li><strong>Integração com APIs:</strong> Testar a comunicação com serviços de consulta de CEP como ViaCEP e BrasilAPI</li>
            <li><strong>Testes de frete:</strong> Simular cálculos de frete em e-commerces com diferentes CEPs de origem e destino</li>
            <li><strong>Popular bancos de dados:</strong> Gerar dados fictícios de endereço em massa para ambientes de homologação</li>
            <li><strong>Testes de cobertura:</strong> Verificar se um sistema atende CEPs de todas as regiões do Brasil</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            História do CEP no Brasil
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            O sistema de CEP foi implantado no Brasil em 1972, inicialmente com 5 dígitos. Em 1992, o formato foi ampliado para 8 dígitos (XXXXX-XXX) para acomodar o crescimento urbano e a necessidade de maior precisão no endereçamento. Hoje, existem mais de 900 mil CEPs cadastrados no Brasil, cobrindo desde grandes centros urbanos até áreas rurais remotas. O CEP é fundamental não apenas para os Correios, mas para todo o ecossistema de logística e e-commerce brasileiro.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            Com o crescimento do comércio eletrônico, o CEP tornou-se essencial para o cálculo de fretes, estimativa de prazos de entrega e definição de áreas de cobertura de transportadoras. APIs como ViaCEP, BrasilAPI e o Webservice dos Correios permitem consultar informações de endereço a partir do CEP, automatizando o preenchimento de formulários e melhorando a experiência do usuário.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Perguntas Frequentes sobre CEP
          </h2>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Como consultar um CEP real?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Para consultar um CEP real, você pode usar o site oficial dos Correios (buscacep.correios.com.br), APIs como ViaCEP (viacep.com.br) ou a BrasilAPI. Esses serviços retornam o endereço completo (logradouro, bairro, cidade e estado) a partir de um CEP válido.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">O CEP gerado é válido?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            O CEP gerado possui o formato correto (8 dígitos), mas como os dígitos são aleatórios, ele pode ou não corresponder a um endereço real. Para obter CEPs reais, consulte os serviços dos Correios. Nosso gerador é ideal para testar a formatação e validação de campos de CEP em formulários.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Quantos CEPs existem no Brasil?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            O Brasil possui mais de 900 mil CEPs cadastrados, cobrindo desde logradouros específicos em grandes cidades até faixas de CEP para localidades rurais e comunidades menores. O número de CEPs continua crescendo à medida que novas áreas são urbanizadas e novos empreendimentos são construídos.
          </p>
        </div>
        <FaqList items={FAQ_LD} />
      </div>
    </>
  );
}

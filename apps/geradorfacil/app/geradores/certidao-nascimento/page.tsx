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
      name: 'O que é a matrícula da certidão de nascimento?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A matrícula da certidão de nascimento é um número único de 32 dígitos, definido pelo Provimento nº 3/2009 do CNJ, que identifica cada registro de nascimento de forma exclusiva no país. Substituiu o antigo sistema de livro, folha e termo utilizado pelos cartórios.',
      },
    },
    {
      '@type': 'Question',
      name: 'Como identificar uma certidão de nascimento pelo número da matrícula?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'O dígito na 15ª posição da matrícula indica o tipo do livro: “1” (Livro A) identifica uma certidão de nascimento. Certidões de casamento usam “2” (Livro B) e de óbito “4” (Livro C). O restante da matrícula contém serventia, acervo, código 55, ano, livro, folha, termo e dígitos verificadores.',
      },
    },
    {
      '@type': 'Question',
      name: 'O que significa o “01” logo após o código do cartório?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'O “01” nas posições 7 e 8 é o código do acervo: indica que o registro pertence ao acervo próprio do cartório (02 indica acervo incorporado de outra serventia). Ele não identifica o tipo de certidão — quem faz isso é o dígito do tipo do livro, na 15ª posição.',
      },
    },
    {
      '@type': 'Question',
      name: 'Em quais sistemas é útil gerar certidões de nascimento fictícias?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'É comum precisar em sistemas de matrícula escolar, cadastros do CadÚnico e Bolsa Família, softwares para cartórios digitais, integrações com a CRC Nacional e em qualquer aplicação que valide o formato da matrícula de 32 dígitos.',
      },
    },
    {
      '@type': 'Question',
      name: 'É legal gerar certidão de nascimento para teste?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sim, desde que seja exclusivamente para testes de software e desenvolvimento. Os números são matematicamente válidos no formato, mas não correspondem a qualquer registro real. Utilizar esses números para simular documentos reais é crime conforme o artigo 297 do Código Penal.',
      },
    },
];

export default function GeradorCertidaoNascimentoPage() {
  // Gerado só no cliente (após a montagem) para evitar divergência de hidratação
  const [results, setResults] = useState<string[]>([]);
  useEffect(() => {
    setResults([generateCertidao('nascimento', true)]);
  }, []);
  const [formatted, setFormatted] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);

  const generate = useCallback(() => {
    const newResults: string[] = [];
    for (let i = 0; i < quantity; i++) {
      newResults.push(generateCertidao('nascimento', formatted));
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
            name: 'Gerador de Certidão de Nascimento - GeradorFacil',
            url: 'https://geradorfacil.com/geradores/certidao-nascimento',
            description:
              'Gere números de matrícula de certidão de nascimento válidos para testes e desenvolvimento de software.',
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
          __html: JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"Como gerar uma certidão de nascimento","description":"Passo a passo para usar o Certidão de Nascimento.","step":[{"@type":"HowToStep","position":1,"name":"Passo 1","text":"Selecione o formato preferido"},{"@type":"HowToStep","position":2,"name":"Passo 2","text":"Defina a quantidade"},{"@type":"HowToStep","position":3,"name":"Passo 3","text":"Clique em \"Gerar Certidão de Nascimento\""},{"@type":"HowToStep","position":4,"name":"Passo 4","text":"Copie a matrícula gerada"}]}),
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[
          { name: 'Início', href: '/' },
          { name: 'Geradores', href: '/geradores' },
          { name: "Certidão de Nascimento", href: '/geradores/certidao-nascimento' },
        ]} />
        <div className="mb-8">
          <nav className="text-sm text-gray-500 dark:text-gray-400 mb-2">
            <a href="/geradores/certidao" className="hover:text-emerald-600 dark:hover:text-emerald-400">Geradores de Certidão</a>
            <span className="mx-2">/</span>
            <span>Nascimento</span>
          </nav>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Gerador de Certidão de Nascimento
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Gere números de matrícula de certidão de nascimento (Livro A, tipo 1) válidos no padrão de 32 dígitos do CNJ, prontos para uso em testes de software.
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
            Gerar Certidão de Nascimento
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
                Apenas para testes de software e desenvolvimento. Os números gerados são matematicamente válidos no formato do CNJ, mas não correspondem a registros reais em nenhum cartório. A falsificação de certidão de nascimento é crime previsto no artigo 297 do Código Penal.
              </p>
            </div>
          </div>
        </div>

        {/* Related */}
        <div className="mt-6 p-5 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-xl">
          <h2 className="text-sm font-semibold text-emerald-900 dark:text-emerald-200 mb-3">
            Veja também
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <a href="/geradores/certidao-casamento" className="text-sm text-emerald-700 dark:text-emerald-300 hover:underline">
              → Gerador de Certidão de Casamento
            </a>
            <a href="/geradores/certidao-obito" className="text-sm text-emerald-700 dark:text-emerald-300 hover:underline">
              → Gerador de Certidão de Óbito
            </a>
            <a href="/geradores/certidao" className="text-sm text-emerald-700 dark:text-emerald-300 hover:underline">
              → Gerador de todos os tipos
            </a>
          </div>
        </div>

        {/* SEO Content */}
        <div className="mt-10 prose prose-gray dark:prose-invert max-w-none">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            O que é a certidão de nascimento?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            A certidão de nascimento é o primeiro documento oficial de qualquer brasileiro. Ela é emitida pelos Cartórios de Registro Civil das Pessoas Naturais e comprova, com fé pública, o nascimento de uma pessoa, trazendo informações como nome completo, data, hora e local do nascimento, filiação, avós e naturalidade. No Brasil, o registro de nascimento é gratuito para a primeira via e deve ser realizado em até 15 dias após o parto, conforme a Lei de Registros Públicos (Lei nº 6.015/1973). É a partir dela que todos os demais documentos — RG, CPF, passaporte, título de eleitor — podem ser emitidos.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Como funciona a matrícula de 32 dígitos
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Desde 2010, por determinação do CNJ (Provimento nº 3/2009), toda certidão de nascimento emitida no Brasil possui uma matrícula única de 32 dígitos, que reúne em um único número os antigos dados de livro, folha e termo. A matrícula segue o formato <code>CCCCCC.AA.55.YYYY.L.NNNNN.FFF.TTTTTTT-DD</code>, com as seguintes partes:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li><strong>CCCCCC (6 dígitos):</strong> Código Nacional da Serventia (CNS) do cartório responsável pelo registro</li>
            <li><strong>AA (2 dígitos):</strong> código do acervo — 01 para acervo próprio, 02 para acervo incorporado</li>
            <li><strong>55 (2 dígitos):</strong> código do serviço de Registro Civil das Pessoas Naturais</li>
            <li><strong>YYYY (4 dígitos):</strong> ano do registro</li>
            <li><strong>L (1 dígito):</strong> tipo do livro — <strong>1 (Livro A) para nascimento</strong></li>
            <li><strong>NNNNN.FFF.TTTTTTT (15 dígitos):</strong> número do livro (5), da folha (3) e do termo (7)</li>
            <li><strong>DD (2 dígitos):</strong> dígitos verificadores calculados pelo algoritmo módulo 11</li>
          </ul>
          <p className="text-gray-600 dark:text-gray-400">
            O tipo do livro <strong>1</strong>, na 15ª posição, é o que distingue uma certidão de nascimento de uma certidão de casamento (tipo 2) ou de óbito (tipo 4). Os dois últimos dígitos são verificadores e garantem que o número foi gerado corretamente — é exatamente o cálculo que nossa ferramenta faz antes de entregar o resultado.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Por que desenvolvedores precisam gerar certidões de nascimento
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Muitos sistemas públicos e privados no Brasil exigem o número da matrícula da certidão de nascimento em formulários de cadastro. Quem desenvolve ou testa esses sistemas precisa de números fictícios matematicamente válidos para popular bancos de dados de teste e simular fluxos de ponta a ponta sem usar dados reais de pessoas. Cenários comuns incluem:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li><strong>Sistemas de matrícula escolar:</strong> redes estaduais e municipais de ensino exigem o número da certidão de nascimento no cadastro do aluno</li>
            <li><strong>CadÚnico e Bolsa Família:</strong> o cadastro único para programas sociais solicita a certidão de nascimento de cada membro do grupo familiar</li>
            <li><strong>Sistemas de vacinação e saúde pública:</strong> cadastros do SUS e do PNI usam o número como chave auxiliar</li>
            <li><strong>CRC Nacional:</strong> integrações com a Central de Informações do Registro Civil exigem matrículas no formato padronizado</li>
            <li><strong>Migrações de sistemas legados:</strong> conversão de registros antigos (livro/folha/termo) para o novo formato CNJ</li>
            <li><strong>Cartórios digitais:</strong> teste de emissão e validação eletrônica de certidões</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Como usar o gerador de certidão de nascimento
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Basta escolher se você quer o número formatado (com pontos e traço) ou apenas os 32 dígitos corridos, selecionar a quantidade que precisa gerar de uma vez, e clicar em <strong>Gerar Certidão de Nascimento</strong>. O resultado aparece instantaneamente e pode ser copiado individualmente ou em lote, com um clique. Todo o processamento acontece no seu navegador — nenhum dado é enviado para servidores externos, e você pode usar a ferramenta offline após o primeiro carregamento.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Segurança e uso responsável
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Os números produzidos são totalmente fictícios. O algoritmo gera combinações válidas de serventia, ano, livro, folha, termo e dígitos verificadores, mas essas combinações não existem nos acervos reais dos cartórios brasileiros. Usar esses números exclusivamente em ambientes de desenvolvimento, QA e homologação é completamente legítimo. <strong>O que não é legítimo</strong> é usar um número gerado para simular um documento real, fraudar cadastros, enganar sistemas em produção ou obter benefícios. A falsificação de certidão de registro civil é crime equiparado à falsificação de documento público (artigo 297 do Código Penal), com pena de reclusão de 2 a 6 anos e multa.
          </p>
        </div>
        <FaqList items={FAQ_LD} />
      </div>
    </>
  );
}

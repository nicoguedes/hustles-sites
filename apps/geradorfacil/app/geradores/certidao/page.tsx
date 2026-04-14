'use client';

import { useState, useCallback } from 'react';
import { Breadcrumbs } from '../../components/Breadcrumbs';

type CertidaoType = 'nascimento' | 'casamento' | 'obito';

function generateCertidao(tipo: CertidaoType, formatted: boolean): string {
  const digits: number[] = [];

  // Serventia (6 digits)
  for (let i = 0; i < 6; i++) {
    digits.push(Math.floor(Math.random() * 10));
  }

  // Tipo de acervo (2 digits)
  const tipoCode = tipo === 'nascimento' ? '01' : tipo === 'casamento' ? '02' : '03';
  digits.push(parseInt(tipoCode[0]));
  digits.push(parseInt(tipoCode[1]));

  // Livro tipo (2 digits)
  digits.push(Math.floor(Math.random() * 10));
  digits.push(Math.floor(Math.random() * 10));

  // Year (4 digits) - between 1950 and 2025
  const year = Math.floor(Math.random() * 76) + 1950;
  const yearStr = year.toString();
  for (let i = 0; i < 4; i++) {
    digits.push(parseInt(yearStr[i]));
  }

  // Tipo de via (1 digit)
  digits.push(Math.floor(Math.random() * 3) + 1);

  // Sequential number (15 digits)
  for (let i = 0; i < 15; i++) {
    digits.push(Math.floor(Math.random() * 10));
  }

  // Calculate 2 check digits using modulo 11
  // First check digit
  let sum1 = 0;
  for (let i = 0; i < 30; i++) {
    const weight = (i % 10) + 2;
    sum1 += digits[i] * weight;
  }
  let check1 = 11 - (sum1 % 11);
  if (check1 >= 10) check1 = check1 === 10 ? 1 : 0;
  digits.push(check1);

  // Second check digit
  let sum2 = 0;
  for (let i = 0; i < 31; i++) {
    const weight = (i % 10) + 2;
    sum2 += digits[i] * weight;
  }
  let check2 = 11 - (sum2 % 11);
  if (check2 >= 10) check2 = check2 === 10 ? 1 : 0;
  digits.push(check2);

  const certidao = digits.join('');

  if (formatted) {
    return `${certidao.slice(0, 6)}.${certidao.slice(6, 8)}.${certidao.slice(8, 10)}.${certidao.slice(10, 14)}.${certidao.slice(14, 15)}.${certidao.slice(15, 20)}.${certidao.slice(20, 23)}.${certidao.slice(23, 30)}-${certidao.slice(30, 32)}`;
  }
  return certidao;
}

export default function GeradorCertidaoPage() {
  const [tipo, setTipo] = useState<CertidaoType>('nascimento');
  const [results, setResults] = useState<string[]>(() => [generateCertidao('nascimento', true)]);
  const [formatted, setFormatted] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);

  const generate = useCallback(() => {
    const newResults: string[] = [];
    for (let i = 0; i < quantity; i++) {
      newResults.push(generateCertidao(tipo, formatted));
    }
    setResults(newResults);
    setCopiedIndex(null);
    setCopiedAll(false);
  }, [tipo, formatted, quantity]);

  const copyToClipboard = useCallback(async (text: string, index: number) => {
    await navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 1500);
  }, []);

  const copyAll = useCallback(async () => {
    await navigator.clipboard.writeText(results.join('\n'));
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 1500);
  }, [results]);

  const tipoLabels: Record<CertidaoType, string> = {
    nascimento: 'Nascimento',
    casamento: 'Casamento',
    obito: 'Óbito',
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Gerador de Certidão - GeradorFacil',
            url: 'https://geradorfacil.com/geradores/certidao',
            description: 'Gere números de matrícula de certidão válidos para testes e desenvolvimento.',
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
                name: 'O que é a matrícula da certidão?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'A matrícula é o número único de identificação de uma certidão de registro civil (nascimento, casamento ou óbito). Ela possui 32 dígitos e segue o padrão estabelecido pelo CNJ (Conselho Nacional de Justiça) desde 2010, substituindo o antigo sistema de livro, folha e termo.',
                },
              },
              {
                '@type': 'Question',
                name: 'Como funciona o formato da matrícula de certidão?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'A matrícula segue o formato SSSSSS.TT.DD.AAAA.V.NNNNN.NNN.NNNNNNN-DD, onde S é o código da serventia, T o tipo de acervo (01=nascimento, 02=casamento, 03=óbito), A o ano, V o tipo de via, N o número sequencial e D os dígitos verificadores.',
                },
              },
              {
                '@type': 'Question',
                name: 'Qual a diferença entre certidão de nascimento, casamento e óbito?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'As três certidões registram eventos distintos do registro civil e possuem o mesmo formato de matrícula com 32 dígitos. A diferença está no tipo de acervo: 01 para nascimento, 02 para casamento e 03 para óbito. O restante da estrutura é idêntico.',
                },
              },
              {
                '@type': 'Question',
                name: 'É legal usar um gerador de certidão?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Sim, desde que seja para fins de teste e desenvolvimento de software. Os números gerados são fictícios e não correspondem a registros reais. A falsificação de certidão de registro civil é crime previsto no Código Penal Brasileiro.',
                },
              },
            ],
          }),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"Como gerar uma matrícula de certidão CNJ","description":"Passo a passo para usar o Gerador de Certidão.","step":[{"@type":"HowToStep","position":1,"name":"Passo 1","text":"Escolha o tipo (nascimento, casamento ou óbito)"},{"@type":"HowToStep","position":2,"name":"Passo 2","text":"Marque se deseja com formatação"},{"@type":"HowToStep","position":3,"name":"Passo 3","text":"Defina a quantidade"},{"@type":"HowToStep","position":4,"name":"Passo 4","text":"Clique em \"Gerar Certidão\" e copie o resultado"}]}),
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[
          { name: 'Início', href: '/' },
          { name: 'Geradores', href: '/geradores' },
          { name: "Gerador de Certidão", href: '/geradores/certidao' },
        ]} />
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Gerador de Certidão
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Gere números de matrícula de certidão de nascimento, casamento ou óbito válidos para testes e desenvolvimento de software.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 mt-6">
          {/* Options */}
          <div className="flex flex-wrap gap-6 mb-6">
            <div className="flex items-center gap-2">
              <label className="text-sm text-gray-700 dark:text-gray-300">
                Tipo:
              </label>
              <select
                value={tipo}
                onChange={(e) => setTipo(e.target.value as CertidaoType)}
                className="rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-sm px-3 py-1.5 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              >
                <option value="nascimento">Nascimento</option>
                <option value="casamento">Casamento</option>
                <option value="obito">Óbito</option>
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

          {/* Generate Button */}
          <button
            onClick={generate}
            className="w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-semibold rounded-xl hover:from-emerald-700 hover:to-teal-700 shadow-lg hover:shadow-xl transition-all active:scale-95"
          >
            Gerar Certidão de {tipoLabels[tipo]}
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
                Para fins de teste e desenvolvimento apenas. Os números gerados são matematicamente válidos, mas não correspondem a certidões reais. A falsificação de certidão de registro civil é crime previsto no Código Penal Brasileiro.
              </p>
            </div>
          </div>
        </div>

        {/* Specific Type Pages */}
        <div className="mt-6">
          <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
            Páginas específicas por tipo de certidão
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <a
              href="/geradores/certidao-nascimento"
              className="group p-4 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-emerald-300 dark:hover:border-emerald-700 hover:shadow-md transition-all"
            >
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                Certidão de Nascimento
              </h3>
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                Tipo de acervo 01 — formato CNJ
              </p>
            </a>
            <a
              href="/geradores/certidao-casamento"
              className="group p-4 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-emerald-300 dark:hover:border-emerald-700 hover:shadow-md transition-all"
            >
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                Certidão de Casamento
              </h3>
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                Tipo de acervo 02 — formato CNJ
              </p>
            </a>
            <a
              href="/geradores/certidao-obito"
              className="group p-4 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-emerald-300 dark:hover:border-emerald-700 hover:shadow-md transition-all"
            >
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                Certidão de Óbito
              </h3>
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                Tipo de acervo 03 — formato CNJ
              </p>
            </a>
          </div>
        </div>

        {/* SEO Content */}
        <div className="mt-10 prose prose-gray dark:prose-invert max-w-none">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Como funciona o Gerador de Certidão?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            A matrícula de certidão de registro civil segue o padrão estabelecido pelo Conselho Nacional de Justiça (CNJ) e é composta por 32 dígitos numéricos. Nosso gerador cria números de matrícula fictícios e matematicamente válidos, ideais para testes de software e desenvolvimento de sistemas. O formato segue a estrutura SSSSSS.TT.DD.AAAA.V.NNNNN.NNN.NNNNNNN-DD.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            Cada segmento da matrícula possui um significado específico: os 6 primeiros dígitos (SSSSSS) identificam a serventia (cartório) responsável pelo registro; os 2 seguintes (TT) indicam o tipo de acervo (01 para nascimento, 02 para casamento, 03 para óbito); DD identifica o tipo de livro; AAAA representa o ano do registro; V indica o tipo de via (1ª via, 2ª via etc.); os 15 dígitos seguintes (N) formam o número sequencial do registro; e os 2 últimos dígitos (DD) são verificadores calculados pelo algoritmo módulo 11.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Para que serve um Gerador de Certidão?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Desenvolvedores que trabalham com sistemas de registro civil, cadastros públicos ou aplicações que exigem número de certidão precisam de dados válidos para testes. Nosso gerador supre essa necessidade de forma prática e segura. Os principais casos de uso incluem:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li><strong>Sistemas de registro civil:</strong> Testar cadastros e consultas de certidões de nascimento, casamento e óbito</li>
            <li><strong>Cartórios digitais:</strong> Validar sistemas de emissão eletrônica de certidões</li>
            <li><strong>Integração com o CRC Nacional:</strong> Testar comunicação com a Central de Informações do Registro Civil</li>
            <li><strong>Sistemas de cadastro:</strong> Testar formulários que exigem número de certidão para matrícula escolar, programas sociais etc.</li>
            <li><strong>Migração de dados:</strong> Converter registros antigos (livro/folha/termo) para o novo formato de matrícula</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            O que é a Certidão de Registro Civil?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            As certidões de registro civil são documentos oficiais que comprovam os principais eventos da vida de uma pessoa: nascimento, casamento e óbito. No Brasil, esses registros são realizados pelos Cartórios de Registro Civil das Pessoas Naturais, que funcionam por delegação do poder público. A certidão de nascimento é o primeiro documento do cidadão brasileiro e serve de base para a emissão de todos os demais documentos, como RG, CPF e título de eleitor.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            Em 2010, o CNJ implementou o sistema de matrícula única com 32 dígitos, substituindo o antigo sistema que utilizava número do livro, folha e termo para identificar os registros. Essa modernização permitiu a criação de um banco de dados nacional integrado, facilitando a consulta e emissão de segundas vias em qualquer cartório do país. A Central de Informações do Registro Civil (CRC Nacional) unifica esses dados e permite consultas eletrônicas, agilizando processos que antes exigiam deslocamento até o cartório de origem.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Tipos de Certidão
          </h2>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Certidão de Nascimento (Tipo 01)</h3>
          <p className="text-gray-600 dark:text-gray-400">
            A certidão de nascimento é o documento que registra o nascimento de uma pessoa e contém dados como nome completo, data e local de nascimento, filiação e nacionalidade. É o documento fundamental para obter todos os demais documentos de identificação. O registro deve ser feito em até 15 dias após o nascimento, sendo gratuito para a primeira via.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Certidão de Casamento (Tipo 02)</h3>
          <p className="text-gray-600 dark:text-gray-400">
            A certidão de casamento comprova a união civil entre duas pessoas e contém informações sobre os cônjuges, data e local do casamento, regime de bens escolhido e eventuais alterações de nome. Após o casamento, a certidão substitui a de nascimento para fins de comprovação de estado civil.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Certidão de Óbito (Tipo 03)</h3>
          <p className="text-gray-600 dark:text-gray-400">
            A certidão de óbito registra o falecimento de uma pessoa e é indispensável para procedimentos como inventário, pensão por morte, encerramento de contas bancárias e cancelamento de documentos. Deve ser emitida dentro de 24 horas após o falecimento.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Segurança e Legalidade
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Os números de matrícula gerados por esta ferramenta são totalmente fictícios, destinados exclusivamente a testes e desenvolvimento de software. Não correspondem a registros reais em nenhum cartório do Brasil. A falsificação de certidão de registro civil é crime grave previsto no artigo 297 do Código Penal (falsificação de documento público), com pena de reclusão de 2 a 6 anos e multa. Esta ferramenta é destinada exclusivamente ao uso legítimo em ambientes de desenvolvimento e educação.
          </p>
        </div>
      </div>
    </>
  );
}

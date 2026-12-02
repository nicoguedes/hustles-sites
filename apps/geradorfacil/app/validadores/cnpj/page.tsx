'use client';

import { useState, useCallback, useEffect } from 'react';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { FaqList, type FaqLdItem } from '../../components/FaqList';
import { copyText } from '../../lib/clipboard';
import { cleanCNPJ, cnpjCheckDigits, formatCNPJ, isAlphanumericCNPJ } from '../../lib/cnpj';

function validateCNPJ(cnpj: string): { valid: boolean; reason: string } {
  const chars = cleanCNPJ(cnpj);

  if (chars.length === 0) {
    return { valid: false, reason: '' };
  }

  if (chars.length !== 14) {
    return { valid: false, reason: `O CNPJ deve ter 14 caracteres. Você digitou ${chars.length} caractere${chars.length !== 1 ? 's' : ''}.` };
  }

  if (!/^\d{2}$/.test(chars.slice(12))) {
    return { valid: false, reason: 'CNPJ inválido: os dois últimos caracteres (dígitos verificadores) devem ser numéricos.' };
  }

  // Check for all same digits
  if (/^(\d)\1{13}$/.test(chars)) {
    return { valid: false, reason: 'CNPJ inválido: todos os dígitos são iguais. Esse padrão não é aceito pela Receita Federal.' };
  }

  const [expectedFirst, expectedSecond] = cnpjCheckDigits(chars.slice(0, 12));
  const actualFirst = parseInt(chars[12], 10);
  const actualSecond = parseInt(chars[13], 10);

  if (actualFirst !== expectedFirst) {
    return { valid: false, reason: `CNPJ inválido: o primeiro dígito verificador está incorreto. Esperado: ${expectedFirst}, encontrado: ${actualFirst}.` };
  }

  if (actualSecond !== expectedSecond) {
    return { valid: false, reason: `CNPJ inválido: o segundo dígito verificador está incorreto. Esperado: ${expectedSecond}, encontrado: ${actualSecond}.` };
  }

  // Extract info
  const base = chars.slice(0, 8);
  const filial = chars.slice(8, 12);
  const isMatriz = filial === '0001';
  const alfa = isAlphanumericCNPJ(chars) ? ' Formato alfanumérico (novo padrão da Receita Federal).' : '';
  const filialLabel = /^\d+$/.test(filial) ? `Filial nº ${parseInt(filial, 10)}` : `Estabelecimento ${filial}`;

  return {
    valid: true,
    reason: `CNPJ matematicamente válido. Base: ${base}, Filial: ${filial} (${isMatriz ? 'Matriz' : filialLabel}).${alfa}`,
  };
}

// Perguntas do JSON-LD FAQPage — também exibidas na página via <FaqList />.
const FAQ_LD: FaqLdItem[] = [
    {
      '@type': 'Question',
      name: 'O validador aceita o CNPJ alfanumérico?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sim. Desde julho de 2026 a Receita Federal emite CNPJs alfanuméricos para novas inscrições: as 12 primeiras posições podem ter letras de A a Z e os 2 dígitos verificadores continuam numéricos. O validador converte cada caractere pelo código ASCII menos 48 (A = 17, B = 18, …) e aplica o mesmo módulo 11. Exemplo válido: 12.ABC.345/01DE-35.',
      },
    },
    {
      '@type': 'Question',
      name: 'Como funciona a validação de CNPJ?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A validação de CNPJ utiliza o algoritmo módulo 11 com pesos específicos. Os 12 primeiros dígitos são multiplicados por pesos [5,4,3,2,9,8,7,6,5,4,3,2] para o primeiro verificador e [6,5,4,3,2,9,8,7,6,5,4,3,2] para o segundo. Se os dígitos calculados coincidirem com os informados, o CNPJ é válido.',
      },
    },
    {
      '@type': 'Question',
      name: 'O que significam os números do CNPJ?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'O CNPJ possui 14 dígitos: os 8 primeiros são o número base da empresa, os 4 seguintes identificam a filial (0001 = matriz), e os 2 últimos são os dígitos verificadores.',
      },
    },
    {
      '@type': 'Question',
      name: 'Um CNPJ válido matematicamente existe na Receita Federal?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Não necessariamente. A validação matemática verifica apenas os dígitos verificadores. Para confirmar se um CNPJ está cadastrado, consulte o site da Receita Federal.',
      },
    },
    {
      '@type': 'Question',
      name: 'Qual a diferença entre CNPJ de matriz e filial?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Os dígitos 9 a 12 do CNPJ indicam a ordem da filial. O número 0001 identifica a matriz (sede principal). Filiais recebem números sequenciais: 0002, 0003, etc.',
      },
    },
];

export default function ValidadorCNPJPage() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState<{ valid: boolean; reason: string } | null>(null);
  const [copiedInput, setCopiedInput] = useState(false);

  const handleInputChange = useCallback((value: string) => {
    const formatted = formatCNPJ(value);
    setInput(formatted);
  }, []);

  // Real-time validation
  useEffect(() => {
    const chars = cleanCNPJ(input);
    if (chars.length === 0) {
      setResult(null);
    } else if (chars.length === 14) {
      setResult(validateCNPJ(input));
    } else {
      setResult({ valid: false, reason: `O CNPJ deve ter 14 caracteres. Você digitou ${chars.length} caractere${chars.length !== 1 ? 's' : ''}.` });
    }
  }, [input]);

  const copyInput = useCallback(async () => {
    await copyText(input);
    setCopiedInput(true);
    setTimeout(() => setCopiedInput(false), 1500);
  }, [input]);

  const clear = useCallback(() => {
    setInput('');
    setResult(null);
  }, []);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Validador de CNPJ - GeradorFacil',
            url: 'https://geradorfacil.com/validadores/cnpj',
            description: 'Valide números de CNPJ em tempo real usando o algoritmo módulo 11.',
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
          __html: JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"Como validar um CNPJ","description":"Passo a passo para usar o Validador de CNPJ.","step":[{"@type":"HowToStep","position":1,"name":"Passo 1","text":"Digite o número do CNPJ no campo"},{"@type":"HowToStep","position":2,"name":"Passo 2","text":"A validação é feita em tempo real"},{"@type":"HowToStep","position":3,"name":"Passo 3","text":"Veja o resultado: válido ou inválido"},{"@type":"HowToStep","position":4,"name":"Passo 4","text":"O algoritmo módulo 11 verifica os dígitos"}]}),
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[
          { name: 'Início', href: '/' },
          { name: 'Validadores', href: '/validadores' },
          { name: "Validador de CNPJ", href: '/validadores/cnpj' },
        ]} />
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Validador de CNPJ
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Verifique se um número de CNPJ é matematicamente válido usando o algoritmo módulo 11.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 mt-6">
          {/* Input */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Digite o CNPJ
            </label>
            <div className="flex gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) => handleInputChange(e.target.value)}
                placeholder="00.000.000/0000-00"
                autoCapitalize="characters"
                spellCheck={false}
                maxLength={18}
                className="flex-1 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-lg font-mono px-4 py-3 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 placeholder:text-gray-400"
                autoFocus
              />
              <button
                onClick={clear}
                className="px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-sm"
              >
                Limpar
              </button>
            </div>
          </div>

          {/* Result */}
          {result && result.reason && (
            <div className={`rounded-xl p-4 ${result.valid
              ? 'bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800'
              : 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800'
            }`}>
              <div className="flex items-start gap-3">
                {result.valid ? (
                  <svg className="w-6 h-6 text-emerald-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ) : (
                  <svg className="w-6 h-6 text-red-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                )}
                <div className="flex-1">
                  <p className={`font-semibold ${result.valid ? 'text-emerald-800 dark:text-emerald-200' : 'text-red-800 dark:text-red-200'}`}>
                    {result.valid ? 'CNPJ Válido' : 'CNPJ Inválido'}
                  </p>
                  <p className={`text-sm mt-1 ${result.valid ? 'text-emerald-700 dark:text-emerald-300' : 'text-red-700 dark:text-red-300'}`}>
                    {result.reason}
                  </p>
                </div>
                {result.valid && (
                  <button
                    onClick={copyInput}
                    className="p-2 rounded-lg hover:bg-emerald-100 dark:hover:bg-emerald-800/50 transition-colors"
                    title="Copiar CNPJ"
                  >
                    {copiedInput ? (
                      <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      <svg className="w-5 h-5 text-emerald-600 dark:text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                    )}
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Quick link to generator */}
          <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-800">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Precisa de um CNPJ para teste?{' '}
              <a href="/geradores/cnpj" className="text-emerald-600 dark:text-emerald-400 hover:underline font-medium">
                Use nosso Gerador de CNPJ
              </a>
            </p>
          </div>
        </div>

        {/* SEO Content */}
        <div className="mt-10 prose prose-gray dark:prose-invert max-w-none">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Como funciona o Validador de CNPJ?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            O Validador de CNPJ utiliza o algoritmo módulo 11, o mesmo empregado pela Receita Federal do Brasil para calcular os dígitos verificadores do CNPJ. O CNPJ (Cadastro Nacional da Pessoa Jurídica) é composto por 14 dígitos no formato XX.XXX.XXX/XXXX-XX. Os 8 primeiros dígitos formam o número base da empresa, os 4 seguintes identificam a filial (0001 para matriz), e os 2 últimos são os dígitos verificadores.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            O algoritmo de validação funciona em duas etapas. Para o primeiro dígito verificador, os 12 primeiros dígitos são multiplicados pelos pesos [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2], a soma é dividida por 11, e o resto determina o dígito. Para o segundo verificador, os 13 primeiros dígitos são multiplicados pelos pesos [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2], e o mesmo processo é aplicado. Se ambos os dígitos calculados coincidirem com os informados, o CNPJ é matematicamente válido.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Para que serve um Validador de CNPJ?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            O validador de CNPJ é uma ferramenta fundamental para desenvolvedores e profissionais que lidam com dados empresariais:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li><strong>Validação de formulários:</strong> Verificar em tempo real se o CNPJ digitado em cadastros de fornecedores e parceiros é válido</li>
            <li><strong>Emissão de notas fiscais:</strong> Conferir CNPJs antes de emitir NF-e ou NFS-e</li>
            <li><strong>Debug e testes:</strong> Confirmar se CNPJs gerados por ferramentas de teste são válidos</li>
            <li><strong>Integração com APIs:</strong> Testar endpoints de validação de CNPJ em sistemas ERP e CRM</li>
            <li><strong>Verificação de parceiros comerciais:</strong> Checar rapidamente se um CNPJ informado segue o formato correto</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Estrutura do CNPJ
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            O CNPJ é composto por 14 dígitos organizados em três partes: a base (8 dígitos), o número de ordem da filial (4 dígitos) e os dígitos verificadores (2 dígitos). A base identifica a empresa de forma única no cadastro da Receita Federal. O número de ordem indica se é a matriz (0001) ou uma filial (0002, 0003, etc.). Os dígitos verificadores são calculados pelo algoritmo módulo 11 a partir dos 12 primeiros dígitos.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            Por exemplo, no CNPJ 11.222.333/0001-81: &quot;11222333&quot; é a base da empresa, &quot;0001&quot; indica que é a matriz, e &quot;81&quot; são os dígitos verificadores. Se a mesma empresa tivesse uma filial, o CNPJ seria 11.222.333/0002-XX, com novos dígitos verificadores calculados para essa combinação.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Validação Matemática vs. Consulta na Receita Federal
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Nosso validador realiza a validação matemática, que verifica se os dígitos verificadores estão corretos. Para confirmar se um CNPJ está cadastrado e ativo na Receita Federal, é necessário consultar o portal oficial (servicos.receita.fazenda.gov.br/servicos/cnpjreva) ou APIs autorizadas como a ReceitaWS e BrasilAPI. A consulta cadastral retorna informações como razão social, nome fantasia, situação cadastral, data de abertura, natureza jurídica e atividade econômica (CNAE).
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            O que é o CNPJ?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            O CNPJ (Cadastro Nacional da Pessoa Jurídica) é o documento de identificação fiscal de empresas no Brasil, administrado pela Receita Federal. Criado em 1998 em substituição ao CGC (Cadastro Geral de Contribuintes), o CNPJ é obrigatório para todas as pessoas jurídicas — empresas, associações, fundações, órgãos públicos e até mesmo condomínios. Ele é exigido para abertura de contas bancárias empresariais, emissão de notas fiscais, participação em licitações e contratação de funcionários.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            Com a simplificação do processo de abertura de empresas nos últimos anos, o CNPJ pode ser obtido pela internet através do portal Redesim (Rede Nacional para a Simplificação do Registro e da Legalização de Empresas e Negócios). Microempreendedores Individuais (MEI) obtêm o CNPJ gratuitamente em poucos minutos pelo Portal do Empreendedor, enquanto empresas maiores necessitam de registro na Junta Comercial.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Perguntas Frequentes sobre Validação de CNPJ
          </h2>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Posso validar CNPJ com ou sem pontuação?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Sim. Nosso validador aceita CNPJ com formatação completa (XX.XXX.XXX/XXXX-XX) ou apenas os 14 dígitos. A formatação é aplicada automaticamente conforme você digita, e a validação ocorre em tempo real.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Como saber se um CNPJ é de matriz ou filial?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Os dígitos 9 a 12 do CNPJ indicam a ordem da unidade. Se for &quot;0001&quot;, trata-se da matriz (sede principal). Números como &quot;0002&quot;, &quot;0003&quot;, etc., indicam filiais. Nosso validador exibe essa informação automaticamente quando o CNPJ é válido.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">O validador aceita o CNPJ alfanumérico?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Sim. Desde julho de 2026 a Receita Federal emite CNPJs alfanuméricos para novas inscrições: as 12 primeiras posições podem ter letras de A a Z e os 2 dígitos verificadores continuam numéricos. O validador converte cada caractere pelo código ASCII menos 48 (A = 17, B = 18, …) e aplica o mesmo módulo 11. Exemplo válido: 12.ABC.345/01DE-35.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">O validador armazena os CNPJs digitados?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Não. Toda a validação é realizada localmente no seu navegador usando JavaScript. Nenhum dado é enviado para servidores externos. Sua privacidade e a confidencialidade dos dados são totalmente preservadas.
          </p>
        </div>
        <FaqList items={FAQ_LD} />
      </div>
    </>
  );
}

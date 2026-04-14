'use client';

import { useState, useCallback, useEffect } from 'react';
import { Breadcrumbs } from '../../components/Breadcrumbs';

function formatCPF(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `${digits.slice(0, 3)}.${digits.slice(3)}`;
  if (digits.length <= 9) return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6)}`;
  return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9)}`;
}

function validateCPF(cpf: string): { valid: boolean; reason: string } {
  const digits = cpf.replace(/\D/g, '');

  if (digits.length === 0) {
    return { valid: false, reason: '' };
  }

  if (digits.length !== 11) {
    return { valid: false, reason: `O CPF deve ter 11 dígitos. Você digitou ${digits.length} dígito${digits.length !== 1 ? 's' : ''}.` };
  }

  // Check for all same digits
  if (/^(\d)\1{10}$/.test(digits)) {
    return { valid: false, reason: 'CPF inválido: todos os dígitos são iguais (ex: 111.111.111-11). Esse padrão não é aceito pela Receita Federal.' };
  }

  // Calculate first check digit
  let sum = 0;
  for (let i = 0; i < 9; i++) {
    sum += parseInt(digits[i]) * (10 - i);
  }
  let remainder = sum % 11;
  const expectedFirst = remainder < 2 ? 0 : 11 - remainder;
  const actualFirst = parseInt(digits[9]);

  if (actualFirst !== expectedFirst) {
    return { valid: false, reason: `CPF inválido: o primeiro dígito verificador está incorreto. Esperado: ${expectedFirst}, encontrado: ${actualFirst}.` };
  }

  // Calculate second check digit
  sum = 0;
  for (let i = 0; i < 10; i++) {
    sum += parseInt(digits[i]) * (11 - i);
  }
  remainder = sum % 11;
  const expectedSecond = remainder < 2 ? 0 : 11 - remainder;
  const actualSecond = parseInt(digits[10]);

  if (actualSecond !== expectedSecond) {
    return { valid: false, reason: `CPF inválido: o segundo dígito verificador está incorreto. Esperado: ${expectedSecond}, encontrado: ${actualSecond}.` };
  }

  // Region info
  const regionDigit = digits[8];
  const regionMap: Record<string, string> = {
    '0': 'Rio Grande do Sul',
    '1': 'Distrito Federal, Goiás, Mato Grosso, Mato Grosso do Sul e Tocantins',
    '2': 'Acre, Amazonas, Amapá, Pará, Rondônia e Roraima',
    '3': 'Ceará, Maranhão e Piauí',
    '4': 'Alagoas, Paraíba, Pernambuco e Rio Grande do Norte',
    '5': 'Bahia e Sergipe',
    '6': 'Minas Gerais',
    '7': 'Espírito Santo e Rio de Janeiro',
    '8': 'São Paulo',
    '9': 'Paraná e Santa Catarina',
  };

  return {
    valid: true,
    reason: `CPF matematicamente válido. Região fiscal: ${regionMap[regionDigit] || 'Desconhecida'} (dígito ${regionDigit}).`,
  };
}

export default function ValidadorCPFPage() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState<{ valid: boolean; reason: string } | null>(null);
  const [copiedInput, setCopiedInput] = useState(false);

  const handleInputChange = useCallback((value: string) => {
    const formatted = formatCPF(value);
    setInput(formatted);
  }, []);

  // Real-time validation
  useEffect(() => {
    const digits = input.replace(/\D/g, '');
    if (digits.length === 0) {
      setResult(null);
    } else if (digits.length === 11) {
      setResult(validateCPF(input));
    } else {
      setResult({ valid: false, reason: `O CPF deve ter 11 dígitos. Você digitou ${digits.length} dígito${digits.length !== 1 ? 's' : ''}.` });
    }
  }, [input]);

  const copyInput = useCallback(async () => {
    await navigator.clipboard.writeText(input);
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
            name: 'Validador de CPF - GeradorFacil',
            url: 'https://geradorfacil.com/validadores/cpf',
            description: 'Valide números de CPF em tempo real usando o algoritmo módulo 11.',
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
                name: 'Como funciona a validação de CPF?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'A validação de CPF utiliza o algoritmo módulo 11 da Receita Federal. Os 9 primeiros dígitos são multiplicados por pesos decrescentes, e o resultado determina os 2 dígitos verificadores. Se os dígitos calculados coincidirem com os informados, o CPF é matematicamente válido.',
                },
              },
              {
                '@type': 'Question',
                name: 'Um CPF válido matematicamente significa que ele existe?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Não. A validação matemática verifica apenas se os dígitos verificadores estão corretos. Para saber se um CPF está cadastrado na Receita Federal, é necessário consultar o site oficial da Receita.',
                },
              },
              {
                '@type': 'Question',
                name: 'Por que CPFs com todos os dígitos iguais são inválidos?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Embora números como 111.111.111-11 passem no cálculo dos dígitos verificadores, eles são considerados inválidos por convenção. A Receita Federal não atribui esses padrões a nenhum contribuinte.',
                },
              },
              {
                '@type': 'Question',
                name: 'Posso validar CPF com ou sem pontuação?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Sim. Nosso validador aceita CPF com formatação (XXX.XXX.XXX-XX) ou apenas os 11 dígitos. A formatação é aplicada automaticamente conforme você digita.',
                },
              },
            ],
          }),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"Como validar um CPF","description":"Passo a passo para usar o Validador de CPF.","step":[{"@type":"HowToStep","position":1,"name":"Passo 1","text":"Digite o número do CPF no campo"},{"@type":"HowToStep","position":2,"name":"Passo 2","text":"A validação é feita em tempo real"},{"@type":"HowToStep","position":3,"name":"Passo 3","text":"Veja o resultado: válido ou inválido"},{"@type":"HowToStep","position":4,"name":"Passo 4","text":"O algoritmo módulo 11 verifica os dígitos"}]}),
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[
          { name: 'Início', href: '/' },
          { name: 'Validadores', href: '/validadores' },
          { name: "Validador de CPF", href: '/validadores/cpf' },
        ]} />
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Validador de CPF
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Verifique se um número de CPF é matematicamente válido usando o algoritmo módulo 11.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 mt-6">
          {/* Input */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Digite o CPF
            </label>
            <div className="flex gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) => handleInputChange(e.target.value)}
                placeholder="000.000.000-00"
                maxLength={14}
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
                    {result.valid ? 'CPF Válido' : 'CPF Inválido'}
                  </p>
                  <p className={`text-sm mt-1 ${result.valid ? 'text-emerald-700 dark:text-emerald-300' : 'text-red-700 dark:text-red-300'}`}>
                    {result.reason}
                  </p>
                </div>
                {result.valid && (
                  <button
                    onClick={copyInput}
                    className="p-2 rounded-lg hover:bg-emerald-100 dark:hover:bg-emerald-800/50 transition-colors"
                    title="Copiar CPF"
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
              Precisa de um CPF para teste?{' '}
              <a href="/geradores/cpf" className="text-emerald-600 dark:text-emerald-400 hover:underline font-medium">
                Use nosso Gerador de CPF
              </a>
            </p>
          </div>
        </div>

        {/* SEO Content */}
        <div className="mt-10 prose prose-gray dark:prose-invert max-w-none">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Como funciona o Validador de CPF?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            O Validador de CPF utiliza o algoritmo módulo 11, o mesmo empregado pela Receita Federal do Brasil para calcular os dígitos verificadores do CPF. O processo de validação verifica se os dois últimos dígitos (dígitos verificadores) do CPF informado correspondem ao resultado esperado pelo cálculo matemático. Se ambos os dígitos estiverem corretos, o CPF é considerado matematicamente válido.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            O algoritmo funciona em duas etapas. Na primeira, os 9 primeiros dígitos são multiplicados por pesos decrescentes de 10 a 2, a soma é dividida por 11, e o resto determina o primeiro dígito verificador. Na segunda etapa, os 10 primeiros dígitos (incluindo o primeiro verificador calculado) são multiplicados por pesos de 11 a 2, e o mesmo processo gera o segundo dígito verificador. Esse sistema de dupla verificação é capaz de detectar a maioria dos erros de digitação.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Para que serve um Validador de CPF?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            O validador de CPF é uma ferramenta essencial para diversas situações no desenvolvimento de software e no dia a dia:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li><strong>Validação de formulários:</strong> Verificar em tempo real se o CPF digitado pelo usuário é matematicamente válido antes de enviar ao servidor</li>
            <li><strong>Debug e testes:</strong> Confirmar se CPFs gerados por ferramentas de teste são válidos</li>
            <li><strong>Verificação rápida:</strong> Checar se um CPF está correto antes de usá-lo em cadastros ou documentos</li>
            <li><strong>Aprendizado:</strong> Entender como funciona o algoritmo de validação módulo 11</li>
            <li><strong>Desenvolvimento de APIs:</strong> Testar endpoints de validação de CPF em sistemas backend</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Validação Matemática vs. Validação na Receita Federal
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            É fundamental entender a diferença entre validação matemática e validação cadastral. A validação matemática, realizada por nosso validador, verifica apenas se os dígitos verificadores do CPF estão corretos segundo o algoritmo módulo 11. Isso significa que o número segue a regra matemática, mas não garante que ele esteja cadastrado na Receita Federal ou que pertença a alguém.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            Para verificar se um CPF está efetivamente cadastrado e ativo, é necessário consultar o site da Receita Federal (servicos.receita.fazenda.gov.br) ou utilizar APIs autorizadas. Essa consulta retorna informações como a situação cadastral (regular, suspensa, cancelada, etc.) e o nome do titular. A validação matemática é o primeiro passo, geralmente implementada no frontend para feedback imediato ao usuário.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Casos Especiais de CPF Inválido
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Além da verificação dos dígitos verificadores, nosso validador também detecta padrões conhecidos de CPF inválido. CPFs com todos os dígitos iguais (como 000.000.000-00, 111.111.111-11, 222.222.222-22, etc.) são matematicamente válidos segundo o algoritmo módulo 11, mas são considerados inválidos por convenção, pois a Receita Federal não atribui esses padrões a nenhum contribuinte. Nosso validador rejeita todos os 10 padrões de dígitos repetidos.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            A Região Fiscal do CPF
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            O nono dígito do CPF indica a região fiscal onde o documento foi originalmente emitido. Quando nosso validador identifica um CPF como válido, ele exibe a região fiscal correspondente. As regiões são: 0 = RS, 1 = DF/GO/MS/MT/TO, 2 = AC/AM/AP/PA/RO/RR, 3 = CE/MA/PI, 4 = AL/PB/PE/RN, 5 = BA/SE, 6 = MG, 7 = ES/RJ, 8 = SP, 9 = PR/SC. Vale ressaltar que, com a emissão de CPF no nascimento desde 2011, essa correspondência regional pode não refletir o local atual de residência do titular.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Perguntas Frequentes sobre Validação de CPF
          </h2>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Posso colar um CPF no campo de validação?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Sim. Nosso validador aceita CPF com formatação (XXX.XXX.XXX-XX) ou apenas os dígitos. Ao colar ou digitar, a formatação é aplicada automaticamente e a validação ocorre em tempo real, sem necessidade de clicar em nenhum botão.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">O que significam os dígitos verificadores?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Os dois últimos dígitos do CPF são calculados a partir dos 9 primeiros usando o algoritmo módulo 11. Eles servem como um &quot;checksum&quot; que permite detectar erros de digitação. Se um único dígito for alterado, os verificadores calculados não corresponderão aos informados, revelando o erro.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">O validador armazena os CPFs digitados?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Não. Toda a validação é feita localmente no seu navegador usando JavaScript. Nenhum dado é enviado para servidores. Sua privacidade é totalmente preservada.
          </p>
        </div>
      </div>
    </>
  );
}

'use client';

import { useState, useCallback, useEffect } from 'react';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { FaqList, type FaqLdItem } from '../../components/FaqList';
import { copyText } from '../../lib/clipboard';

type CardBrand = 'visa' | 'mastercard' | 'amex' | 'random';

const brandLabels: Record<CardBrand, string> = {
  visa: 'Visa',
  mastercard: 'Mastercard',
  amex: 'American Express',
  random: 'Aleatório',
};

function luhnCheckDigit(partialNumber: string): number {
  const digits = (partialNumber + '0').split('').map(Number);
  let sum = 0;
  const parity = digits.length % 2;
  for (let i = 0; i < digits.length - 1; i++) {
    let d = digits[i];
    if (i % 2 === parity) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    sum += d;
  }
  return (10 - (sum % 10)) % 10;
}

function generateCard(brand: CardBrand, formatted: boolean): { number: string; brand: string } {
  let actualBrand = brand;
  if (brand === 'random') {
    const brands: CardBrand[] = ['visa', 'mastercard', 'amex'];
    actualBrand = brands[Math.floor(Math.random() * brands.length)];
  }

  let prefix: string;
  let length: number;

  switch (actualBrand) {
    case 'visa':
      prefix = '4';
      length = 16;
      break;
    case 'mastercard': {
      const mc = 51 + Math.floor(Math.random() * 5); // 51-55
      prefix = mc.toString();
      length = 16;
      break;
    }
    case 'amex': {
      prefix = Math.random() < 0.5 ? '34' : '37';
      length = 15;
      break;
    }
    default:
      prefix = '4';
      length = 16;
  }

  // Generate random middle digits
  let partial = prefix;
  const remaining = length - prefix.length - 1; // -1 for check digit
  for (let i = 0; i < remaining; i++) {
    partial += Math.floor(Math.random() * 10).toString();
  }

  // Calculate Luhn check digit
  const checkDigit = luhnCheckDigit(partial);
  const cardNumber = partial + checkDigit.toString();

  let display = cardNumber;
  if (formatted) {
    if (actualBrand === 'amex') {
      // Amex: XXXX XXXXXX XXXXX
      display = `${cardNumber.slice(0, 4)} ${cardNumber.slice(4, 10)} ${cardNumber.slice(10)}`;
    } else {
      // Visa/MC: XXXX XXXX XXXX XXXX
      display = cardNumber.replace(/(.{4})/g, '$1 ').trim();
    }
  }

  return { number: display, brand: brandLabels[actualBrand] };
}

// Perguntas do JSON-LD FAQPage — também exibidas na página via <FaqList />.
const FAQ_LD: FaqLdItem[] = [
    {
      '@type': 'Question',
      name: 'O que é o algoritmo de Luhn?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'O algoritmo de Luhn (também chamado de módulo 10) é uma fórmula de checksum usada para validar números de cartões de crédito, IMEI e outros identificadores. Ele detecta erros de digitação simples e transposições de dígitos adjacentes.',
      },
    },
    {
      '@type': 'Question',
      name: 'O cartão de crédito gerado funciona para compras?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Não. Os números gerados passam na validação do algoritmo de Luhn, mas não estão vinculados a nenhuma conta real. Eles não possuem data de validade, CVV ou titular válidos, e não podem ser usados para transações financeiras.',
      },
    },
    {
      '@type': 'Question',
      name: 'É legal gerar números de cartão de crédito?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sim, desde que seja para fins de teste e desenvolvimento de software. Usar números de cartão (reais ou gerados) para cometer fraudes é crime previsto no Código Penal brasileiro.',
      },
    },
    {
      '@type': 'Question',
      name: 'Como identificar a bandeira de um cartão pelo número?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Visa começa com 4 e tem 16 dígitos. Mastercard começa com 51-55 e tem 16 dígitos. American Express começa com 34 ou 37 e tem 15 dígitos. Elo, Hipercard e outras bandeiras possuem prefixos próprios.',
      },
    },
];

export default function GeradorCartaoCreditoPage() {
  const [brand, setBrand] = useState<CardBrand>('random');
  const [formatted, setFormatted] = useState(true);
  const [quantity, setQuantity] = useState(1);
  // Gerado só no cliente (após a montagem) para evitar divergência de hidratação
  const [results, setResults] = useState<{ number: string; brand: string }[]>([]);
  useEffect(() => {
    setResults([generateCard('random', true)]);
  }, []);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);

  const generate = useCallback(() => {
    const items: { number: string; brand: string }[] = [];
    for (let i = 0; i < quantity; i++) {
      items.push(generateCard(brand, formatted));
    }
    setResults(items);
    setCopiedIndex(null);
    setCopiedAll(false);
  }, [brand, formatted, quantity]);

  const copyToClipboard = useCallback(async (text: string, index: number) => {
    await copyText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 1500);
  }, []);

  const copyAll = useCallback(async () => {
    await copyText(results.map(r => r.number).join('\n'));
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 1500);
  }, [results]);

  const getBrandColor = (brandName: string) => {
    switch (brandName) {
      case 'Visa': return 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300';
      case 'Mastercard': return 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300';
      case 'American Express': return 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300';
      default: return 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300';
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Gerador de Cartão de Crédito - GeradorFacil',
            url: 'https://geradorfacil.com/geradores/cartao-credito',
            description: 'Gere números de cartão de crédito válidos para testes e desenvolvimento.',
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
          __html: JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"Como gerar um número de cartão de crédito válido","description":"Passo a passo para usar o Cartão de Crédito.","step":[{"@type":"HowToStep","position":1,"name":"Passo 1","text":"Escolha a bandeira (Visa, Mastercard ou Amex)"},{"@type":"HowToStep","position":2,"name":"Passo 2","text":"Defina se deseja com formatação"},{"@type":"HowToStep","position":3,"name":"Passo 3","text":"Selecione a quantidade"},{"@type":"HowToStep","position":4,"name":"Passo 4","text":"Clique em \"Gerar Cartão\" e copie o resultado"}]}),
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[
          { name: 'Início', href: '/' },
          { name: 'Geradores', href: '/geradores' },
          { name: "Cartão de Crédito", href: '/geradores/cartao-credito' },
        ]} />
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Gerador de Cartão de Crédito
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Gere números de cartão de crédito válidos (algoritmo de Luhn) para testes e desenvolvimento de software.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 mt-6">
          {/* Options */}
          <div className="flex flex-wrap gap-6 mb-6">
            <div className="flex items-center gap-2">
              <label className="text-sm text-gray-700 dark:text-gray-300">
                Bandeira:
              </label>
              <select
                value={brand}
                onChange={(e) => setBrand(e.target.value as CardBrand)}
                className="rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-sm px-3 py-1.5 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              >
                <option value="random">Aleatório</option>
                <option value="visa">Visa</option>
                <option value="mastercard">Mastercard</option>
                <option value="amex">American Express</option>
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
                Com espaços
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
            Gerar Cartão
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
                {results.map((card, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between bg-gray-50 dark:bg-gray-800 rounded-xl px-4 py-3"
                  >
                    <div className="flex items-center gap-3">
                      <span className={`px-2 py-0.5 text-xs font-medium rounded ${getBrandColor(card.brand)}`}>
                        {card.brand}
                      </span>
                      <code className="text-lg font-mono text-gray-900 dark:text-white">
                        {card.number}
                      </code>
                    </div>
                    <button
                      onClick={() => copyToClipboard(card.number, index)}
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
                Para fins de teste e desenvolvimento apenas. Os números gerados não estão vinculados a contas reais e não podem ser usados para transações financeiras. O uso fraudulento de cartões é crime previsto em lei.
              </p>
            </div>
          </div>
        </div>

        {/* SEO Content */}
        <div className="mt-10 prose prose-gray dark:prose-invert max-w-none">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Como funciona o Gerador de Cartão de Crédito?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Nosso gerador de cartão de crédito utiliza o algoritmo de Luhn (também conhecido como algoritmo módulo 10) para criar números matematicamente válidos. Esse algoritmo foi inventado por Hans Peter Luhn em 1954 e é utilizado por todas as grandes bandeiras de cartão de crédito do mundo para validar números de cartão. O processo funciona assim: primeiro, um prefixo é escolhido de acordo com a bandeira selecionada. Em seguida, dígitos aleatórios são gerados para completar o número, e o último dígito é calculado como dígito verificador pelo algoritmo de Luhn.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            O algoritmo de Luhn funciona somando os dígitos do número com uma regra especial: dígitos em posições pares (da direita para a esquerda) são dobrados, e se o resultado for maior que 9, subtrai-se 9. A soma total de todos os dígitos deve ser divisível por 10. Esse mecanismo detecta a maioria dos erros de digitação, incluindo transposição de dígitos adjacentes, garantindo a integridade do número.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Bandeiras Suportadas
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Nosso gerador suporta as três principais bandeiras internacionais de cartão de crédito, cada uma com seu formato específico:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li><strong>Visa:</strong> Começa com o dígito 4 e possui 16 dígitos. É a bandeira mais aceita no mundo, presente em mais de 200 países e territórios.</li>
            <li><strong>Mastercard:</strong> Começa com dígitos entre 51 e 55 e possui 16 dígitos. É a segunda maior rede de pagamentos do mundo.</li>
            <li><strong>American Express (Amex):</strong> Começa com 34 ou 37 e possui 15 dígitos. Diferencia-se pelo formato de exibição: XXXX XXXXXX XXXXX (4-6-5) em vez do padrão 4-4-4-4.</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Para que serve um Gerador de Cartão de Crédito?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Desenvolvedores de e-commerce e sistemas de pagamento precisam de números de cartão válidos para testar suas integrações. Os principais cenários de uso incluem:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li><strong>Testes de checkout:</strong> Verificar se o formulário de pagamento aceita e valida corretamente os números de cartão</li>
            <li><strong>Integração com gateways:</strong> Testar a comunicação com processadores de pagamento como Stripe, PagSeguro e Cielo</li>
            <li><strong>Validação de frontend:</strong> Garantir que máscaras de input, detecção de bandeira e formatação funcionem corretamente</li>
            <li><strong>Testes automatizados:</strong> Popular cenários de teste end-to-end com dados realistas</li>
            <li><strong>Demonstrações:</strong> Mostrar fluxos de pagamento em apresentações sem usar dados reais</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Segurança e Legalidade
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Os números de cartão gerados por esta ferramenta são matematicamente válidos segundo o algoritmo de Luhn, mas não estão vinculados a nenhuma conta bancária real. Eles não possuem data de validade, CVV, nome do titular ou limite de crédito associados. Portanto, não podem ser utilizados para realizar compras ou transações financeiras de qualquer tipo. O uso de números de cartão (reais ou gerados) para cometer fraudes financeiras é crime previsto nos artigos 155 §4° (furto qualificado mediante fraude), 171 (estelionato) e 298 (falsificação de documento particular) do Código Penal Brasileiro. Esta ferramenta destina-se exclusivamente a testes de software.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Perguntas Frequentes sobre Cartão de Crédito
          </h2>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">O número gerado pode coincidir com um cartão real?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Embora matematicamente possível, a probabilidade é extremamente baixa. Com 16 dígitos, existem bilhões de combinações possíveis. Além disso, mesmo que o número coincida, ele não terá o CVV, data de validade e nome do titular corretos, tornando-o inutilizável para transações.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Por que os gateways de pagamento rejeitam esses números?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Gateways de pagamento como Stripe, PagSeguro e Cielo verificam não apenas o algoritmo de Luhn, mas também se o número está vinculado a uma conta real, se o CVV corresponde, se a data de validade é válida e se há saldo/limite disponível. Números gerados passam apenas na primeira verificação (Luhn), falhando em todas as outras.
          </p>
        </div>
        <FaqList items={FAQ_LD} />
      </div>
    </>
  );
}

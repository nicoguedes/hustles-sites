'use client';

import { useState } from 'react';
import { Breadcrumbs } from '../../components/Breadcrumbs';

const UNIDADES = ['', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove'];
const ESPECIAIS = ['dez', 'onze', 'doze', 'treze', 'quatorze', 'quinze', 'dezesseis', 'dezessete', 'dezoito', 'dezenove'];
const DEZENAS = ['', '', 'vinte', 'trinta', 'quarenta', 'cinquenta', 'sessenta', 'setenta', 'oitenta', 'noventa'];
const CENTENAS = ['', 'cento', 'duzentos', 'trezentos', 'quatrocentos', 'quinhentos', 'seiscentos', 'setecentos', 'oitocentos', 'novecentos'];

function groupToWords(n: number): string {
  if (n === 0) return '';
  if (n === 100) return 'cem';

  const parts: string[] = [];
  const c = Math.floor(n / 100);
  const d = Math.floor((n % 100) / 10);
  const u = n % 10;

  if (c > 0) parts.push(CENTENAS[c]);

  if (d === 1) {
    parts.push(ESPECIAIS[u]);
  } else {
    if (d > 1) parts.push(DEZENAS[d]);
    if (u > 0) parts.push(UNIDADES[u]);
  }

  return parts.join(' e ');
}

function numberToWords(input: string): string {
  if (!input || input === '-' || input === ',' || input === '-,') return '';

  const isNegative = input.startsWith('-');
  const clean = isNegative ? input.slice(1) : input;

  const [intPart, decPart] = clean.split(',');
  const intNum = parseInt(intPart || '0', 10);

  if (isNaN(intNum)) return 'Número inválido';

  let result = '';

  if (intNum === 0) {
    result = 'zero';
  } else {
    const groups: { value: number; label: string; labelPlural: string }[] = [];

    const billions = Math.floor(intNum / 1_000_000_000);
    const millions = Math.floor((intNum % 1_000_000_000) / 1_000_000);
    const thousands = Math.floor((intNum % 1_000_000) / 1_000);
    const remainder = intNum % 1_000;

    if (billions > 0) groups.push({ value: billions, label: 'bilhão', labelPlural: 'bilhões' });
    if (millions > 0) groups.push({ value: millions, label: 'milhão', labelPlural: 'milhões' });
    if (thousands > 0) groups.push({ value: thousands, label: 'mil', labelPlural: 'mil' });
    if (remainder > 0) groups.push({ value: remainder, label: '', labelPlural: '' });

    const parts: string[] = [];
    for (const group of groups) {
      const words = group.value === 1 && group.label === 'mil'
        ? 'mil'
        : `${groupToWords(group.value)}${group.label ? ` ${group.value > 1 ? group.labelPlural : group.label}` : ''}`;
      parts.push(words);
    }

    // Join with "e" for the last part if it's < 100 or uses "e" connector
    if (parts.length === 1) {
      result = parts[0];
    } else {
      const last = parts[parts.length - 1];
      const rest = parts.slice(0, -1);
      // Use "e" if last group < 100 or is an exact hundred
      const lastValue = groups[groups.length - 1].value;
      if (lastValue < 100 || lastValue % 100 === 0) {
        result = `${rest.join(', ')} e ${last}`;
      } else {
        result = `${rest.join(', ')}, ${last}`;
      }
    }
  }

  if (decPart && decPart.length > 0) {
    const decNum = parseInt(decPart, 10);
    if (!isNaN(decNum) && decNum > 0) {
      const decWords = numberToWords(String(decNum));
      result += ` vírgula ${decWords}`;
    }
  }

  if (isNegative && result !== 'zero') {
    result = `menos ${result}`;
  }

  return result;
}

export default function NumeroExtensoPage() {
  const [input, setInput] = useState('');
  const [copied, setCopied] = useState(false);

  const result = numberToWords(input);

  const handleInput = (value: string) => {
    // Allow digits, comma, minus at start
    const cleaned = value.replace(/[^0-9,\-]/g, '');
    // Only one comma
    const parts = cleaned.split(',');
    if (parts.length > 2) return;
    // Only minus at start
    if (cleaned.indexOf('-') > 0) return;
    setInput(cleaned);
  };

  const copyResult = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Número por Extenso - GeradorFacil',
            url: 'https://geradorfacil.com/ferramentas/numero-extenso',
            description: 'Converta números para extenso em português online.',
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
                name: 'Como se escreve 1000 por extenso?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'O número 1000 por extenso é escrito como "mil" em português. Diferente de outros idiomas, em português não se diz "um mil", apenas "mil".',
                },
              },
              {
                '@type': 'Question',
                name: 'Qual a diferença entre bilhão e trilhão?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'No Brasil, bilhão equivale a mil milhões (1.000.000.000, ou 10⁹) e trilhão equivale a mil bilhões (1.000.000.000.000, ou 10¹²). Essa convenção segue a escala curta, usada também nos Estados Unidos.',
                },
              },
              {
                '@type': 'Question',
                name: 'Como escrever números decimais por extenso?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Números decimais são escritos com a palavra "vírgula" separando a parte inteira da decimal. Por exemplo, 3,14 se escreve "três vírgula quatorze". Nossa ferramenta faz essa conversão automaticamente.',
                },
              },
              {
                '@type': 'Question',
                name: 'Quando preciso escrever números por extenso?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Números por extenso são exigidos em cheques, contratos, documentos jurídicos, procurações, notas promissórias e outros documentos oficiais. Também é recomendado em textos literários e jornalísticos para números de zero a dez.',
                },
              },
            ],
          }),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"Como converter número para extenso","description":"Passo a passo para usar o Número por Extenso.","step":[{"@type":"HowToStep","position":1,"name":"Passo 1","text":"Digite o número no campo"},{"@type":"HowToStep","position":2,"name":"Passo 2","text":"A conversão é feita automaticamente"},{"@type":"HowToStep","position":3,"name":"Passo 3","text":"Veja o número escrito por extenso"},{"@type":"HowToStep","position":4,"name":"Passo 4","text":"Copie o resultado"}]}),
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[
          { name: 'Início', href: '/' },
          { name: 'Ferramentas', href: '/ferramentas' },
          { name: "Número por Extenso", href: '/ferramentas/numero-extenso' },
        ]} />
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Número por Extenso
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Converta números para extenso em português. Suporte a inteiros, decimais e negativos até bilhões.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Digite o número
            </label>
            <input
              type="text"
              value={input}
              onChange={(e) => handleInput(e.target.value)}
              className="w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-4 py-3 text-2xl font-mono focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              placeholder="Ex: 1234"
            />
          </div>

          {result && (
            <div className="mt-6">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Por extenso
              </label>
              <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 min-h-[3rem] flex items-center">
                <p className="text-xl text-emerald-600 dark:text-emerald-400 font-medium first-letter:uppercase">
                  {result}
                </p>
              </div>
              <button
                onClick={copyResult}
                className="mt-3 text-sm text-emerald-600 dark:text-emerald-400 hover:underline"
              >
                {copied ? 'Copiado!' : 'Copiar resultado'}
              </button>
            </div>
          )}

          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[42, 100, 1500, 1000000].map((n) => (
              <button
                key={n}
                onClick={() => setInput(String(n))}
                className="text-sm py-2 px-3 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              >
                {n.toLocaleString('pt-BR')}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 prose prose-gray dark:prose-invert max-w-none">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Conversor de Números para Extenso em Português
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Nossa ferramenta de conversão de números para extenso transforma qualquer número em sua representação escrita em português brasileiro, seguindo as regras gramaticais da língua. A conversão é feita em tempo real enquanto você digita, suportando números inteiros de até bilhões, números decimais (com vírgula) e números negativos. É a ferramenta ideal para quem precisa preencher cheques, contratos, procurações e outros documentos que exigem valores por extenso.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            Escrever números por extenso corretamente é uma habilidade importante no mundo profissional e acadêmico. Erros na grafia podem invalidar documentos legais, causar confusão em transações financeiras e demonstrar falta de atenção em trabalhos formais. Nossa ferramenta elimina a possibilidade de erros, gerando automaticamente a versão correta por extenso de qualquer número.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Regras de Escrita de Números por Extenso
          </h2>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-2">
            <li><strong>Uso de &quot;e&quot;:</strong> A conjunção &quot;e&quot; conecta centenas, dezenas e unidades (cento e vinte e três). Também é usada quando o último grupo é inferior a 100</li>
            <li><strong>Cem vs. cento:</strong> Usa-se &quot;cem&quot; apenas para o número 100 exato. Para valores de 101 a 199, usa-se &quot;cento&quot; (cento e um, cento e cinquenta)</li>
            <li><strong>Mil:</strong> O número 1.000 é simplesmente &quot;mil&quot;, nunca &quot;um mil&quot;. Porém, 2.000 é &quot;dois mil&quot;, 3.000 é &quot;três mil&quot;, etc.</li>
            <li><strong>Milhão e bilhão:</strong> Usam-se as formas &quot;milhão&quot; (singular) e &quot;milhões&quot; (plural), &quot;bilhão&quot; e &quot;bilhões&quot;</li>
            <li><strong>Vírgula decimal:</strong> Em português brasileiro, a vírgula separa a parte inteira da decimal. Escrevemos &quot;vírgula&quot; por extenso (3,5 = &quot;três vírgula cinco&quot;)</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Quando Escrever Números por Extenso
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Existem situações em que escrever números por extenso é obrigatório ou recomendado:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-2">
            <li><strong>Cheques:</strong> O valor por extenso no cheque é obrigatório e tem prevalência legal sobre o valor numérico em caso de divergência</li>
            <li><strong>Contratos:</strong> Valores em contratos devem ser escritos por extenso, geralmente entre parênteses após o valor numérico</li>
            <li><strong>Documentos jurídicos:</strong> Procurações, escrituras, notas promissórias e outros documentos legais exigem valores por extenso</li>
            <li><strong>Textos formais:</strong> Regras da ABNT recomendam escrever por extenso números de zero a dez em textos acadêmicos</li>
            <li><strong>Jornalismo:</strong> Manuais de redação jornalística geralmente pedem números por extenso de zero a dez ou de zero a vinte</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Exemplos de Conversão
          </h2>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li>42 → quarenta e dois</li>
            <li>100 → cem</li>
            <li>101 → cento e um</li>
            <li>1.000 → mil</li>
            <li>1.500 → mil e quinhentos</li>
            <li>2.350 → dois mil, trezentos e cinquenta</li>
            <li>1.000.000 → um milhão</li>
            <li>1.234.567 → um milhão, duzentos e trinta e quatro mil, quinhentos e sessenta e sete</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Perguntas Frequentes
          </h2>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Como se escreve 1000 por extenso?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            O número 1.000 se escreve simplesmente como &quot;mil&quot;. Em português, nunca se diz &quot;um mil&quot; — a forma correta é apenas &quot;mil&quot;. Já para múltiplos, usa-se o numeral antes: &quot;dois mil&quot;, &quot;três mil&quot;, etc.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">O conversor suporta números muito grandes?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Sim, o conversor suporta números de até bilhões (999.999.999.999). Para a grande maioria das aplicações práticas, como cheques e contratos, essa faixa é mais que suficiente.
          </p>
        </div>
      </div>
    </>
  );
}

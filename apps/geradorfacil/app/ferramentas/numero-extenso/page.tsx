'use client';

import { useState } from 'react';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { copyText } from '../../lib/clipboard';
import { inteiroPorExtenso, reaisPorExtenso, MAX_EXTENSO } from '../../lib/extenso';

type Modo = 'numero' | 'reais';

const MAX_DIGITOS_INTEIROS = 15; // até 999 trilhões

/** Número genérico (inteiro, decimal, negativo) por extenso. Entrada no formato pt-BR. */
function numberToWords(input: string): string {
  if (!input || input === '-' || input === ',' || input === '-,') return '';

  const isNegative = input.startsWith('-');
  let body = isNegative ? input.slice(1) : input;
  // Ponto é separador de milhar (1.234.567). Se não houver vírgula e o trecho após o único
  // ponto não tiver 3 dígitos (ex.: "3.5"), trata o ponto como vírgula decimal.
  if (!body.includes(',') && /^\d+\.(\d{1,2}|\d{4,})$/.test(body)) body = body.replace('.', ',');
  const clean = body.replace(/\./g, '');
  const [intRaw, decPart] = clean.split(',');
  const intPart = (intRaw || '0').replace(/^0+(?=\d)/, '');

  if (!/^\d+$/.test(intPart)) return 'Número inválido';
  if (intPart.length > MAX_DIGITOS_INTEIROS) return 'Número muito grande (máximo: 999 trilhões)';

  const intNum = parseInt(intPart, 10);
  if (intNum > MAX_EXTENSO) return 'Número muito grande (máximo: 999 trilhões)';
  let result = inteiroPorExtenso(intNum);

  if (decPart && /^\d+$/.test(decPart)) {
    const dec = decPart.slice(0, MAX_DIGITOS_INTEIROS);
    const decNum = parseInt(dec, 10);
    if (decNum > 0) {
      // Zeros à esquerda são lidos: 1,05 → "um vírgula zero cinco"
      const zeros = dec.match(/^0*/)![0].length;
      const prefix = Array(zeros).fill('zero').join(' ');
      result += ` vírgula ${prefix ? prefix + ' ' : ''}${inteiroPorExtenso(decNum)}`;
    }
  }

  if (isNegative && result !== 'zero') {
    result = `menos ${result}`;
  }

  return result;
}

/** Valor em reais (pt-BR: "1.500,50") por extenso. */
function moneyToWords(input: string): string {
  if (!input || input === ',') return '';
  const clean = input.replace(/\./g, '');
  const [intRaw, decRaw = ''] = clean.split(',');
  const intPart = (intRaw || '0').replace(/^0+(?=\d)/, '');
  if (!/^\d+$/.test(intPart) || (decRaw && !/^\d+$/.test(decRaw))) return 'Valor inválido';
  if (intPart.length > MAX_DIGITOS_INTEIROS) return 'Valor muito grande (máximo: 999 trilhões de reais)';
  const centavos = decRaw ? parseInt(decRaw.slice(0, 2).padEnd(2, '0'), 10) : 0;
  const valor = parseInt(intPart, 10) + centavos / 100;
  return reaisPorExtenso(valor);
}

interface FAQ {
  q: string;
  a: string;
}

// FAQ única: renderizada na página e no JSON-LD (FAQPage deve refletir o conteúdo visível).
const FAQS: FAQ[] = [
  {
    q: 'Como se escreve 1000 por extenso?',
    a: 'O número 1.000 se escreve simplesmente "mil". Em português não se diz "um mil" — a forma correta é apenas "mil". Para múltiplos, usa-se o numeral antes: "dois mil", "três mil" etc. Em valores, R$ 1.000,00 é "mil reais".',
  },
  {
    q: 'Como escrever R$ 1.500,00 por extenso?',
    a: 'R$ 1.500,00 se escreve "mil e quinhentos reais". O "e" aparece porque o último grupo (500) é uma centena exata. Já R$ 1.550,00 é "mil quinhentos e cinquenta reais", sem "e" depois de "mil".',
  },
  {
    q: 'Como se escreve 1 milhão de reais por extenso?',
    a: 'R$ 1.000.000,00 se escreve "um milhão de reais". Quando o valor é um milhão, bilhão ou trilhão redondo, usa-se a preposição "de" antes de "reais". Se houver outras casas, ela some: R$ 1.200.000,00 é "um milhão e duzentos mil reais".',
  },
  {
    q: 'Como escrever centavos por extenso?',
    a: 'Os centavos vêm depois dos reais, ligados por "e": R$ 25,90 é "vinte e cinco reais e noventa centavos". Use "centavo" no singular só para 1 centavo (R$ 0,01 = "um centavo"). Valores menores que um real dispensam a palavra "reais": R$ 0,50 = "cinquenta centavos".',
  },
  {
    q: 'O valor por extenso vale mais que o valor em números no cheque?',
    a: 'Sim. Pela Lei do Cheque (Lei nº 7.357/1985, art. 12), quando há diferença entre o valor escrito por extenso e o valor em algarismos, prevalece o valor por extenso. Por isso é importante escrevê-lo sem erros.',
  },
  {
    q: 'Catorze ou quatorze: qual é o certo?',
    a: 'As duas formas são corretas e estão registradas no Vocabulário Ortográfico da Língua Portuguesa (VOLP). "Quatorze" é a mais usada no Brasil, e é a que nossa ferramenta utiliza.',
  },
  {
    q: 'Como escrever números decimais por extenso?',
    a: 'Números decimais são escritos com a palavra "vírgula" separando a parte inteira da decimal. Por exemplo, 3,14 se escreve "três vírgula quatorze" e 1,05 se escreve "um vírgula zero cinco". Nossa ferramenta faz essa conversão automaticamente.',
  },
  {
    q: 'Qual a diferença entre bilhão e trilhão?',
    a: 'No Brasil, bilhão equivale a mil milhões (1.000.000.000, ou 10⁹) e trilhão equivale a mil bilhões (1.000.000.000.000, ou 10¹²). Essa convenção segue a escala curta, usada também nos Estados Unidos.',
  },
  {
    q: 'Quando preciso escrever números por extenso?',
    a: 'Números por extenso são exigidos em cheques, contratos, documentos jurídicos, procurações, notas promissórias, recibos e outros documentos oficiais. Também é recomendado em textos literários e jornalísticos para números de zero a dez.',
  },
  {
    q: 'O conversor suporta números muito grandes?',
    a: 'Sim. O conversor aceita números inteiros de até 999 trilhões (999.999.999.999.999), com parte decimal, e valores em reais com centavos. Para cheques, contratos e recibos, essa faixa é mais que suficiente.',
  },
];

const EXEMPLOS_REAIS: [string, string][] = [
  ['R$ 0,50', 'cinquenta centavos'],
  ['R$ 1,00', 'um real'],
  ['R$ 15,75', 'quinze reais e setenta e cinco centavos'],
  ['R$ 100,00', 'cem reais'],
  ['R$ 250,00', 'duzentos e cinquenta reais'],
  ['R$ 1.000,00', 'mil reais'],
  ['R$ 1.500,00', 'mil e quinhentos reais'],
  ['R$ 2.345,67', 'dois mil trezentos e quarenta e cinco reais e sessenta e sete centavos'],
  ['R$ 10.000,00', 'dez mil reais'],
  ['R$ 1.000.000,00', 'um milhão de reais'],
];

export default function NumeroExtensoPage() {
  const [modo, setModo] = useState<Modo>('numero');
  const [input, setInput] = useState('');
  const [maiusculas, setMaiusculas] = useState(false);
  const [copied, setCopied] = useState(false);

  const raw = modo === 'reais' ? moneyToWords(input) : numberToWords(input);
  const isError = /inválido|muito grande/.test(raw);
  const result = maiusculas && !isError ? raw.toLocaleUpperCase('pt-BR') : raw;

  const handleInput = (value: string) => {
    setCopied(false);
    if (modo === 'reais') {
      // Dígitos, pontos de milhar e uma vírgula; no máximo 2 casas de centavos
      const cleaned = value.replace(/R\$\s?/g, '').replace(/[^0-9.,]/g, '');
      const parts = cleaned.split(',');
      if (parts.length > 2) return;
      if (parts[1] && parts[1].length > 2) return;
      setInput(cleaned);
      return;
    }
    // Dígitos, pontos de milhar, uma vírgula e sinal de menos no início
    const cleaned = value.replace(/[^0-9.,\-]/g, '');
    const parts = cleaned.split(',');
    if (parts.length > 2) return;
    if (cleaned.indexOf('-') > 0) return;
    setInput(cleaned);
  };

  const trocarModo = (m: Modo) => {
    setModo(m);
    setCopied(false);
    setInput((v) => (m === 'reais' ? v.replace(/-/g, '') : v));
  };

  const copyResult = async () => {
    await copyText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const exemplos: { label: string; value: string; modo: Modo }[] = [
    { label: '42', value: '42', modo: 'numero' },
    { label: '1.500', value: '1500', modo: 'numero' },
    { label: '3,14', value: '3,14', modo: 'numero' },
    { label: '1.000.000', value: '1000000', modo: 'numero' },
    { label: 'R$ 250,00', value: '250,00', modo: 'reais' },
    { label: 'R$ 1.500,00', value: '1.500,00', modo: 'reais' },
    { label: 'R$ 2.345,67', value: '2.345,67', modo: 'reais' },
    { label: 'R$ 1.000.000,00', value: '1.000.000,00', modo: 'reais' },
  ];

  const tabClass = (active: boolean) =>
    `flex-1 py-2 rounded-xl text-sm font-medium transition-all ${
      active ? 'bg-emerald-600 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
    }`;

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
            description: 'Converta números e valores em reais para extenso em português online.',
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
            mainEntity: FAQS.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
          }),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"Como converter número para extenso","description":"Passo a passo para usar o Número por Extenso.","step":[{"@type":"HowToStep","position":1,"name":"Passo 1","text":"Escolha entre número ou valor em reais"},{"@type":"HowToStep","position":2,"name":"Passo 2","text":"Digite o número no campo"},{"@type":"HowToStep","position":3,"name":"Passo 3","text":"Veja o número escrito por extenso em tempo real"},{"@type":"HowToStep","position":4,"name":"Passo 4","text":"Copie o resultado"}]}),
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
            Escreva números e valores em reais por extenso em português, na hora. Ideal para
            cheques, contratos e recibos. Suporte a inteiros, decimais, negativos e centavos até
            trilhões.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6">
          <div className="flex gap-2 mb-4" role="tablist" aria-label="Tipo de conversão">
            <button role="tab" aria-selected={modo === 'numero'} onClick={() => trocarModo('numero')} className={tabClass(modo === 'numero')}>
              Número
            </button>
            <button role="tab" aria-selected={modo === 'reais'} onClick={() => trocarModo('reais')} className={tabClass(modo === 'reais')}>
              Valor em reais (R$)
            </button>
          </div>

          <div>
            <label htmlFor="numero-extenso-input" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {modo === 'reais' ? 'Digite o valor em reais' : 'Digite o número'}
            </label>
            <div className="relative">
              {modo === 'reais' && (
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl font-mono text-gray-400">R$</span>
              )}
              <input
                id="numero-extenso-input"
                type="text"
                inputMode="decimal"
                value={input}
                onChange={(e) => handleInput(e.target.value)}
                className={`w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 py-3 text-2xl font-mono focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 ${modo === 'reais' ? 'pl-16 pr-4' : 'px-4'}`}
                placeholder={modo === 'reais' ? '1.500,00' : 'Ex: 1234'}
              />
            </div>
          </div>

          <label className="mt-3 flex items-center gap-2 cursor-pointer w-fit">
            <input
              type="checkbox"
              checked={maiusculas}
              onChange={(e) => setMaiusculas(e.target.checked)}
              className="w-4 h-4 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
            />
            <span className="text-sm text-gray-700 dark:text-gray-300">Resultado em letras maiúsculas</span>
          </label>

          {result && (
            <div className="mt-6">
              <p className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Por extenso
              </p>
              <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 min-h-[3rem] flex items-center">
                <p className={`text-xl font-medium first-letter:uppercase ${isError ? 'text-red-500' : 'text-emerald-600 dark:text-emerald-400'}`}>
                  {result}
                </p>
              </div>
              {!isError && (
                <button
                  onClick={copyResult}
                  className="mt-3 text-sm text-emerald-600 dark:text-emerald-400 hover:underline"
                >
                  {copied ? 'Copiado!' : 'Copiar resultado'}
                </button>
              )}
            </div>
          )}

          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-2">
            {exemplos.map((ex) => (
              <button
                key={ex.label}
                onClick={() => {
                  setModo(ex.modo);
                  setInput(ex.value);
                  setCopied(false);
                }}
                className="text-sm py-2 px-3 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              >
                {ex.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 prose prose-gray dark:prose-invert max-w-none">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Conversor de Números para Extenso em Português
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Nossa ferramenta de conversão de números para extenso transforma qualquer número em sua representação escrita em português brasileiro, seguindo as regras gramaticais da língua. A conversão é feita em tempo real enquanto você digita, suportando números inteiros de até trilhões, números decimais (com vírgula), números negativos e valores monetários em reais com centavos. É a ferramenta ideal para quem precisa preencher cheques, contratos, procurações, recibos e outros documentos que exigem valores por extenso.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            Escrever números por extenso corretamente é uma habilidade importante no mundo profissional e acadêmico. Erros na grafia podem invalidar documentos legais, causar confusão em transações financeiras e demonstrar falta de atenção em trabalhos formais. Nossa ferramenta elimina a possibilidade de erros, gerando automaticamente a versão correta por extenso de qualquer número.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Regras de Escrita de Números por Extenso
          </h2>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-2">
            <li><strong>Uso de &quot;e&quot;:</strong> A conjunção &quot;e&quot; conecta centenas, dezenas e unidades (cento e vinte e três). Entre os grupos de milhar, ela só aparece antes do último grupo quando ele é menor que 100 ou uma centena exata: &quot;mil e cinco&quot;, &quot;mil e quinhentos&quot;, mas &quot;mil quinhentos e cinquenta&quot;</li>
            <li><strong>Cem vs. cento:</strong> Usa-se &quot;cem&quot; apenas para o número 100 exato. Para valores de 101 a 199, usa-se &quot;cento&quot; (cento e um, cento e cinquenta)</li>
            <li><strong>Mil:</strong> O número 1.000 é simplesmente &quot;mil&quot;, nunca &quot;um mil&quot;. Porém, 2.000 é &quot;dois mil&quot;, 3.000 é &quot;três mil&quot;, etc.</li>
            <li><strong>Milhão, bilhão e trilhão:</strong> Usam-se as formas &quot;milhão&quot; (singular) e &quot;milhões&quot; (plural), &quot;bilhão&quot; e &quot;bilhões&quot;, &quot;trilhão&quot; e &quot;trilhões&quot;</li>
            <li><strong>Vírgula decimal:</strong> Em português brasileiro, a vírgula separa a parte inteira da decimal. Escrevemos &quot;vírgula&quot; por extenso (3,5 = &quot;três vírgula cinco&quot;; 1,05 = &quot;um vírgula zero cinco&quot;)</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Como Escrever Valores em Reais por Extenso
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Valores monetários seguem as mesmas regras dos números, com alguns cuidados extras. Selecione a aba &quot;Valor em reais (R$)&quot; no conversor acima para que a ferramenta aplique tudo isso automaticamente:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-2">
            <li><strong>Real ou reais:</strong> use &quot;real&quot; apenas para R$ 1,00 (&quot;um real&quot;); de dois em diante, &quot;reais&quot;</li>
            <li><strong>Centavos:</strong> ligue reais e centavos com &quot;e&quot; — R$ 10,50 = &quot;dez reais e cinquenta centavos&quot;. Para R$ 0,01, &quot;um centavo&quot;</li>
            <li><strong>&quot;De reais&quot;:</strong> milhões, bilhões e trilhões redondos levam &quot;de&quot;: &quot;um milhão de reais&quot;, &quot;dois bilhões de reais&quot;. Se houver milhares ou centenas depois, a preposição some: &quot;um milhão e quinhentos mil reais&quot;</li>
            <li><strong>Valores abaixo de R$ 1,00:</strong> escreva apenas os centavos — R$ 0,75 = &quot;setenta e cinco centavos&quot;</li>
          </ul>

          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">
            Tabela de valores em reais por extenso
          </h3>
          <div className="overflow-x-auto">
            <table className="text-sm">
              <thead>
                <tr>
                  <th className="text-left pr-6">Valor</th>
                  <th className="text-left">Por extenso</th>
                </tr>
              </thead>
              <tbody>
                {EXEMPLOS_REAIS.map(([v, e]) => (
                  <tr key={v}>
                    <td className="pr-6 whitespace-nowrap font-mono">{v}</td>
                    <td>{e}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Como Preencher um Cheque por Extenso
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            O cheque tem dois campos de valor: um em algarismos, no canto superior direito, e outro por extenso, na linha &quot;Pague por este cheque a quantia de&quot;. Pela Lei do Cheque (Lei nº 7.357/1985), se os dois forem diferentes, vale o valor escrito por extenso. Siga estes passos para evitar problemas:
          </p>
          <ol className="text-gray-600 dark:text-gray-400 list-decimal pl-5 space-y-2">
            <li>Escreva o valor numérico com centavos, sem deixar espaço antes do primeiro algarismo (ex.: <strong>1.500,00</strong>).</li>
            <li>Na linha do extenso, comece junto à margem esquerda e escreva o valor completo, incluindo &quot;reais&quot; e os centavos, se houver: <em>mil e quinhentos reais</em>.</li>
            <li>Preencha o espaço restante com um traço ou com &quot;#&quot; para impedir que alguém acrescente palavras.</li>
            <li>Confira se o extenso corresponde exatamente ao número — use o conversor acima para tirar a dúvida.</li>
            <li>Informe o favorecido, a cidade, a data e assine como no cadastro do banco.</li>
          </ol>
          <p className="text-gray-600 dark:text-gray-400">
            Em contratos, o costume é escrever o valor numérico seguido do extenso entre parênteses: &quot;R$ 2.345,67 (dois mil trezentos e quarenta e cinco reais e sessenta e sete centavos)&quot;. Precisa emitir um comprovante de pagamento? O nosso{' '}
            <a href="/geradores/recibo" className="text-emerald-600 dark:text-emerald-400 hover:underline">gerador de recibo</a>{' '}
            já preenche o valor por extenso e gera o PDF.
          </p>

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
            <li><strong>Recibos e notas promissórias:</strong> o valor por extenso reduz o risco de adulteração e de dúvidas sobre a quantia paga</li>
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
            <li>2.350 → dois mil trezentos e cinquenta</li>
            <li>1.000.000 → um milhão</li>
            <li>1.234.567 → um milhão duzentos e trinta e quatro mil quinhentos e sessenta e sete</li>
            <li>3,14 → três vírgula quatorze</li>
            <li>−15 → menos quinze</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Perguntas Frequentes
          </h2>
          {FAQS.map((f) => (
            <div key={f.q}>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">{f.q}</h3>
              <p className="text-gray-600 dark:text-gray-400">{f.a}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

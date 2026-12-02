'use client';

import { useState, useCallback, useEffect } from 'react';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { FaqList, type FaqLdItem } from '../../components/FaqList';
import { copyText } from '../../lib/clipboard';

const LOREM_WORDS = [
  'lorem', 'ipsum', 'dolor', 'sit', 'amet', 'consectetur', 'adipiscing', 'elit',
  'sed', 'do', 'eiusmod', 'tempor', 'incididunt', 'ut', 'labore', 'et', 'dolore',
  'magna', 'aliqua', 'enim', 'ad', 'minim', 'veniam', 'quis', 'nostrud',
  'exercitation', 'ullamco', 'laboris', 'nisi', 'aliquip', 'ex', 'ea', 'commodo',
  'consequat', 'duis', 'aute', 'irure', 'in', 'reprehenderit', 'voluptate',
  'velit', 'esse', 'cillum', 'fugiat', 'nulla', 'pariatur', 'excepteur', 'sint',
  'occaecat', 'cupidatat', 'non', 'proident', 'sunt', 'culpa', 'qui', 'officia',
  'deserunt', 'mollit', 'anim', 'id', 'est', 'laborum', 'at', 'vero', 'eos',
  'accusamus', 'iusto', 'odio', 'dignissimos', 'ducimus', 'blanditiis',
  'praesentium', 'voluptatum', 'deleniti', 'atque', 'corrupti', 'quos', 'dolores',
  'quas', 'molestias', 'recusandae', 'itaque', 'earum', 'rerum', 'hic', 'tenetur',
  'sapiente', 'delectus', 'aut', 'reiciendis', 'voluptatibus', 'maiores', 'alias',
  'perferendis', 'doloribus', 'asperiores', 'repellat', 'temporibus', 'quibusdam',
  'illum', 'fugit', 'quo', 'voluptas', 'nemo', 'quisquam', 'placeat', 'facere',
  'possimus', 'omnis', 'voluptatem', 'accusantium', 'doloremque', 'laudantium',
  'totam', 'rem', 'aperiam', 'eaque', 'ipsa', 'quae', 'ab', 'illo', 'inventore',
  'veritatis', 'quasi', 'architecto', 'beatae', 'vitae', 'dicta', 'explicabo',
  'aspernatur', 'odit', 'quia', 'consequuntur', 'magni', 'ratione',
  'nesciunt', 'neque', 'porro', 'numquam', 'eius', 'modi', 'tempora',
];

const CLASSIC_START = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. ';

function randomWord(): string {
  return LOREM_WORDS[Math.floor(Math.random() * LOREM_WORDS.length)];
}

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function generateSentence(): string {
  const wordCount = 8 + Math.floor(Math.random() * 12);
  const words: string[] = [];
  for (let i = 0; i < wordCount; i++) {
    words.push(randomWord());
  }
  words[0] = capitalize(words[0]);
  return words.join(' ') + '.';
}

function generateParagraph(): string {
  const sentenceCount = 3 + Math.floor(Math.random() * 5);
  const sentences: string[] = [];
  for (let i = 0; i < sentenceCount; i++) {
    sentences.push(generateSentence());
  }
  return sentences.join(' ');
}

function generateLoremIpsum(
  mode: 'paragraphs' | 'sentences' | 'words',
  count: number,
  startClassic: boolean
): string {
  if (mode === 'words') {
    const words: string[] = [];
    if (startClassic) {
      const classicWords = CLASSIC_START.trim().replace(/[.,]/g, '').split(/\s+/);
      words.push(...classicWords.slice(0, Math.min(count, classicWords.length)));
    }
    while (words.length < count) {
      words.push(randomWord());
    }
    return words.slice(0, count).join(' ');
  }

  if (mode === 'sentences') {
    const sentences: string[] = [];
    if (startClassic) {
      sentences.push(CLASSIC_START.trim());
    }
    while (sentences.length < count) {
      sentences.push(generateSentence());
    }
    return sentences.slice(0, count).join(' ');
  }

  // paragraphs
  const paragraphs: string[] = [];
  if (startClassic) {
    paragraphs.push(CLASSIC_START + generateParagraph());
  }
  while (paragraphs.length < count) {
    paragraphs.push(generateParagraph());
  }
  return paragraphs.slice(0, count).join('\n\n');
}

// Perguntas do JSON-LD FAQPage — também exibidas na página via <FaqList />.
const FAQ_LD: FaqLdItem[] = [
    {
      '@type': 'Question',
      name: 'O que é Lorem Ipsum e de onde vem?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Lorem Ipsum é um texto placeholder usado desde o século XVI na indústria gráfica. Ele tem origem em um trecho da obra "De Finibus Bonorum et Malorum" de Cícero, escrita em 45 a.C. O texto foi adaptado e embaralhado ao longo dos séculos para uso em diagramação.',
      },
    },
    {
      '@type': 'Question',
      name: 'Por que usar Lorem Ipsum em vez de texto real?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Lorem Ipsum permite que designers e desenvolvedores foquem no layout e na tipografia sem que o conteúdo do texto distraia a atenção. Usar texto real em protótipos pode levar clientes e revisores a se concentrarem no conteúdo em vez do design.',
      },
    },
    {
      '@type': 'Question',
      name: 'Lorem Ipsum prejudica o SEO do meu site?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sim, se publicado em produção. Lorem Ipsum deve ser usado apenas em fases de desenvolvimento e prototipação. Antes de publicar seu site, substitua todo o texto placeholder por conteúdo real e relevante para garantir um bom posicionamento nos mecanismos de busca.',
      },
    },
    {
      '@type': 'Question',
      name: 'Quantos parágrafos de Lorem Ipsum devo usar?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Depende do layout. Para cards e previews, 1 a 2 parágrafos são suficientes. Para páginas de artigo ou blog, use 3 a 5 parágrafos para simular o conteúdo real. Nosso gerador permite escolher a quantidade exata de parágrafos, frases ou palavras.',
      },
    },
];

export default function GeradorLoremIpsumPage() {
  const [mode, setMode] = useState<'paragraphs' | 'sentences' | 'words'>('paragraphs');
  const [count, setCount] = useState(3);
  const [startClassic, setStartClassic] = useState(true);
  // Gerado só no cliente (após a montagem) para evitar divergência de hidratação
  const [result, setResult] = useState('');
  useEffect(() => {
    setResult(generateLoremIpsum('paragraphs', 3, true));
  }, []);
  const [copied, setCopied] = useState(false);

  const generate = useCallback(() => {
    setResult(generateLoremIpsum(mode, count, startClassic));
    setCopied(false);
  }, [mode, count, startClassic]);

  const copyToClipboard = useCallback(async () => {
    await copyText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }, [result]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Gerador de Lorem Ipsum - GeradorFacil',
            url: 'https://geradorfacil.com/geradores/lorem-ipsum',
            description: 'Gere texto Lorem Ipsum placeholder para seus projetos.',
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
          __html: JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"Como gerar texto Lorem Ipsum","description":"Passo a passo para usar o Gerador de Texto.","step":[{"@type":"HowToStep","position":1,"name":"Passo 1","text":"Selecione o tipo (palavras, frases ou parágrafos)"},{"@type":"HowToStep","position":2,"name":"Passo 2","text":"Defina a quantidade desejada"},{"@type":"HowToStep","position":3,"name":"Passo 3","text":"Clique em \"Gerar Texto\""},{"@type":"HowToStep","position":4,"name":"Passo 4","text":"Copie e use no seu projeto"}]}),
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[
          { name: 'Início', href: '/' },
          { name: 'Geradores', href: '/geradores' },
          { name: "Gerador de Texto", href: '/geradores/lorem-ipsum' },
        ]} />
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Gerador de Lorem Ipsum
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Gere texto placeholder para seus projetos de design e desenvolvimento.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 mt-6">
          <div className="flex flex-wrap gap-4 mb-6">
            {/* Mode selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Tipo
              </label>
              <div className="flex rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
                {[
                  { value: 'paragraphs' as const, label: 'Parágrafos' },
                  { value: 'sentences' as const, label: 'Frases' },
                  { value: 'words' as const, label: 'Palavras' },
                ].map(({ value, label }) => (
                  <button
                    key={value}
                    onClick={() => setMode(value)}
                    className={`px-4 py-2 text-sm font-medium transition-colors ${
                      mode === value
                        ? 'bg-emerald-600 text-white'
                        : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Count */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Quantidade
              </label>
              <input
                type="number"
                min={1}
                max={mode === 'words' ? 1000 : mode === 'sentences' ? 100 : 50}
                value={count}
                onChange={(e) => setCount(Math.max(1, Number(e.target.value)))}
                className="w-24 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-2 text-sm focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          <label className="flex items-center gap-2 cursor-pointer mb-6">
            <input
              type="checkbox"
              checked={startClassic}
              onChange={(e) => setStartClassic(e.target.checked)}
              className="w-4 h-4 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
            />
            <span className="text-sm text-gray-700 dark:text-gray-300">
              Começar com &quot;Lorem ipsum dolor sit amet...&quot;
            </span>
          </label>

          <button
            onClick={generate}
            className="w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-semibold rounded-xl hover:from-emerald-700 hover:to-teal-700 shadow-lg hover:shadow-xl transition-all active:scale-95"
          >
            Gerar Lorem Ipsum
          </button>

          {result && (
            <div className="mt-6">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                  Resultado
                </h2>
                <button
                  onClick={copyToClipboard}
                  className="text-sm text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1"
                >
                  {copied ? (
                    <>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Copiado!
                    </>
                  ) : (
                    <>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                      Copiar
                    </>
                  )}
                </button>
              </div>
              <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 whitespace-pre-wrap text-sm text-gray-700 dark:text-gray-300 leading-relaxed max-h-96 overflow-y-auto">
                {result}
              </div>
            </div>
          )}
        </div>

        <div className="mt-10 prose prose-gray dark:prose-invert max-w-none">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            O que é Lorem Ipsum?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Lorem Ipsum é um texto de preenchimento (placeholder) utilizado pela indústria gráfica, editorial e de design desde o século XVI. Ele tem origem em um trecho da obra &quot;De Finibus Bonorum et Malorum&quot; (Sobre os Extremos do Bem e do Mal), escrita pelo filósofo romano Cícero em 45 a.C. O texto original em latim foi adaptado e embaralhado ao longo dos séculos, criando o texto que conhecemos hoje.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            O trecho original de Cícero discute a teoria do hedonismo e da ética, mas a versão Lorem Ipsum foi intencionalmente modificada para que o texto não tenha significado coerente em latim. Isso é proposital: o objetivo do Lorem Ipsum é servir como texto provisório sem distrair o leitor com conteúdo significativo, permitindo que a atenção se concentre no design visual.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Por que usar Lorem Ipsum?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            O Lorem Ipsum é preferido em relação a textos aleatórios ou repetitivos por vários motivos:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-2">
            <li><strong>Distribuição natural de letras:</strong> O Lorem Ipsum tem uma distribuição de caracteres e comprimento de palavras semelhante ao texto real em idiomas latinos, proporcionando uma aparência mais realista nos layouts</li>
            <li><strong>Não distrai:</strong> Ao contrário de texto em português ou inglês, o Lorem Ipsum não prende a atenção do leitor, permitindo que designers e clientes foquem na estrutura visual</li>
            <li><strong>Padrão da indústria:</strong> É universalmente reconhecido por designers, desenvolvedores e clientes como texto provisório, evitando confusões sobre se o conteúdo é final</li>
            <li><strong>Preenchimento consistente:</strong> Garante que protótipos tenham volume de texto realista para avaliar o espaçamento, a tipografia e a hierarquia visual</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Quando usar Lorem Ipsum?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            O Lorem Ipsum é útil em diversas situações de design e desenvolvimento:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li><strong>Wireframes e protótipos:</strong> Preencher áreas de conteúdo em fases iniciais de design</li>
            <li><strong>Mockups de sites e aplicativos:</strong> Simular como o texto real ficará no layout</li>
            <li><strong>Design gráfico:</strong> Testar fontes, tamanhos, espaçamento e alinhamento</li>
            <li><strong>Apresentações para clientes:</strong> Mostrar propostas de layout antes do conteúdo final estar pronto</li>
            <li><strong>Testes de responsividade:</strong> Avaliar como diferentes quantidades de texto afetam o layout em telas variadas</li>
            <li><strong>Templates e temas:</strong> Preencher modelos de sites, newsletters e materiais impressos</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Lorem Ipsum e SEO
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Um ponto importante: Lorem Ipsum <strong>nunca deve ser publicado em páginas de produção</strong>. Motores de busca como Google podem penalizar sites que contenham texto placeholder, considerando-os como conteúdo de baixa qualidade ou páginas inacabadas. Sempre substitua todo o Lorem Ipsum por conteúdo real, relevante e otimizado para SEO antes de publicar seu site.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Alternativas ao Lorem Ipsum
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Embora o Lorem Ipsum seja o padrão mais comum, existem alternativas criativas que podem ser mais adequadas em certos contextos:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li><strong>Texto real aproximado:</strong> Usar conteúdo similar ao esperado para melhor avaliar o design</li>
            <li><strong>Hipster Ipsum:</strong> Versões temáticas com vocabulário moderno ou humorístico</li>
            <li><strong>Texto no idioma alvo:</strong> Usar Lorem Ipsum no idioma do projeto pode ser mais representativo para espaçamento e formatação</li>
          </ul>
          <p className="text-gray-600 dark:text-gray-400">
            Nosso gerador permite configurar a quantidade exata de parágrafos, frases ou palavras que você precisa, com a opção de começar com o clássico &quot;Lorem ipsum dolor sit amet...&quot; ou com texto totalmente aleatório.
          </p>
        </div>

        <FaqList items={FAQ_LD} />

      </div>
    </>
  );
}

'use client';

import { useState, useCallback } from 'react';
import { AdPlaceholder } from '@hustles/ui/ads';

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

export default function GeradorLoremIpsumPage() {
  const [mode, setMode] = useState<'paragraphs' | 'sentences' | 'words'>('paragraphs');
  const [count, setCount] = useState(3);
  const [startClassic, setStartClassic] = useState(true);
  const [result, setResult] = useState('');
  const [copied, setCopied] = useState(false);

  const generate = useCallback(() => {
    setResult(generateLoremIpsum(mode, count, startClassic));
    setCopied(false);
  }, [mode, count, startClassic]);

  const copyToClipboard = useCallback(async () => {
    await navigator.clipboard.writeText(result);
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

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Gerador de Lorem Ipsum
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Gere texto placeholder para seus projetos de design e desenvolvimento.
          </p>
        </div>

        <AdPlaceholder type="banner" label="Espaco para Anuncio (banner)" />

        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 mt-6">
          <div className="flex flex-wrap gap-4 mb-6">
            {/* Mode selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Tipo
              </label>
              <div className="flex rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
                {[
                  { value: 'paragraphs' as const, label: 'Paragrafos' },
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
              Comecar com &quot;Lorem ipsum dolor sit amet...&quot;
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

        <AdPlaceholder type="in-content" label="Espaco para Anuncio (in-content)" />

        <div className="mt-10 prose prose-gray dark:prose-invert max-w-none">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            O que e Lorem Ipsum?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Lorem Ipsum e um texto padrao usado pela industria grafica e de design desde o seculo XVI. Ele e utilizado como texto placeholder (provisorio) em layouts e projetos visuais, permitindo que designers e desenvolvedores foquem no design sem se distrair com o conteudo.
          </p>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Quando usar?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Use Lorem Ipsum em prototipos, wireframes, mockups e qualquer projeto onde o conteudo final ainda nao esteja disponivel. E uma pratica comum em web design, design grafico e desenvolvimento de software.
          </p>
        </div>

        <AdPlaceholder type="banner" label="Espaco para Anuncio (banner)" />
      </div>
    </>
  );
}

'use client';

import { useState, useMemo } from 'react';

const SOCIAL_LIMITS = [
  { name: 'Twitter/X', limit: 280, color: 'bg-sky-500' },
  { name: 'Instagram (legenda)', limit: 2200, color: 'bg-pink-500' },
  { name: 'Facebook (post)', limit: 63206, color: 'bg-blue-600' },
  { name: 'LinkedIn (post)', limit: 3000, color: 'bg-blue-700' },
  { name: 'YouTube (título)', limit: 100, color: 'bg-red-600' },
  { name: 'TikTok (legenda)', limit: 2200, color: 'bg-gray-900 dark:bg-gray-100' },
  { name: 'WhatsApp (status)', limit: 700, color: 'bg-green-600' },
];

function analyzeText(text: string) {
  const characters = text.length;
  const charactersNoSpaces = text.replace(/\s/g, '').length;
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const sentences = text.trim()
    ? text.split(/[.!?]+/).filter((s) => s.trim().length > 0).length
    : 0;
  const paragraphs = text.trim()
    ? text.split(/\n\s*\n/).filter((p) => p.trim().length > 0).length
    : 0;
  // Average reading speed in Portuguese: ~200 words per minute
  const readingTimeMinutes = Math.ceil(words / 200);

  return { characters, charactersNoSpaces, words, sentences, paragraphs, readingTimeMinutes };
}

export default function ContadorCaracteresPage() {
  const [text, setText] = useState('');

  const stats = useMemo(() => analyzeText(text), [text]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Contador de Caracteres - GeradorFacil',
            url: 'https://geradorfacil.com/ferramentas/contador-caracteres',
            description: 'Conte caracteres, palavras, frases e parágrafos online.',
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
                name: 'Qual o limite de caracteres do Twitter (X)?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'O Twitter (agora X) permite até 280 caracteres por tweet para contas gratuitas. Assinantes do X Premium podem publicar tweets mais longos. Use nosso contador de caracteres para verificar se seu texto cabe no limite antes de publicar.',
                },
              },
              {
                '@type': 'Question',
                name: 'Espaços contam como caracteres?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Sim, espaços são contados como caracteres na maioria das redes sociais e plataformas. Nosso contador mostra tanto a contagem com espaços quanto sem espaços, para que você tenha controle total sobre o tamanho do seu texto.',
                },
              },
              {
                '@type': 'Question',
                name: 'Quantas palavras cabem em uma página A4?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Uma página A4 com fonte tamanho 12 e espaçamento simples comporta aproximadamente 500 palavras. Com espaçamento duplo, esse número cai para cerca de 250 palavras. Use nosso contador para monitorar a quantidade de palavras do seu texto.',
                },
              },
              {
                '@type': 'Question',
                name: 'Qual o limite de caracteres da legenda do Instagram?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'O Instagram permite até 2.200 caracteres nas legendas de posts. Porém, apenas os primeiros 125 caracteres aparecem sem precisar clicar em "mais". Por isso, é importante colocar as informações mais relevantes no início da legenda.',
                },
              },
            ],
          }),
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Contador de Caracteres
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Conte caracteres, palavras, frases e parágrafos em tempo real. Inclui limites para redes sociais.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 mt-6">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={10}
            className="w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-4 py-3 text-base focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 resize-y"
            placeholder="Cole ou digite seu texto aqui..."
          />

          {/* Stats grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mt-6">
            {[
              { label: 'Caracteres', value: stats.characters },
              { label: 'Sem espaços', value: stats.charactersNoSpaces },
              { label: 'Palavras', value: stats.words },
              { label: 'Frases', value: stats.sentences },
              { label: 'Parágrafos', value: stats.paragraphs },
              { label: 'Tempo de leitura', value: `${stats.readingTimeMinutes} min` },
            ].map(({ label, value }) => (
              <div
                key={label}
                className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 text-center"
              >
                <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                  {value}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Social media limits */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 mt-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Limites de Redes Sociais
          </h2>
          <div className="space-y-3">
            {SOCIAL_LIMITS.map(({ name, limit, color }) => {
              const percentage = Math.min((stats.characters / limit) * 100, 100);
              const isOver = stats.characters > limit;
              return (
                <div key={name}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-gray-700 dark:text-gray-300">
                      {name}
                    </span>
                    <span
                      className={`text-sm font-mono ${
                        isOver ? 'text-red-500 font-semibold' : 'text-gray-500 dark:text-gray-400'
                      }`}
                    >
                      {stats.characters}/{limit}
                    </span>
                  </div>
                  <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        isOver ? 'bg-red-500' : color
                      }`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-10 prose prose-gray dark:prose-invert max-w-none">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Contador de Caracteres Online
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Nosso contador de caracteres e palavras online é perfeito para escritores, estudantes, profissionais de marketing e qualquer pessoa que precise contar caracteres rapidamente. A ferramenta analisa seu texto em tempo real, mostrando estatísticas detalhadas.
          </p>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Por que contar caracteres?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Redes sociais possuem limites de caracteres para postagens. Saber exatamente quantos caracteres seu texto possui ajuda a otimizar suas publicações no Twitter, Instagram, LinkedIn e outras plataformas.
          </p>
        </div>

      </div>
    </>
  );
}

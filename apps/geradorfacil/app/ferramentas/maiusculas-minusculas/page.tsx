'use client';

import { useState } from 'react';
import { Breadcrumbs } from '../../components/Breadcrumbs';

type CaseMode = 'upper' | 'lower' | 'capitalize' | 'alternating' | 'title';

function convertCase(text: string, mode: CaseMode): string {
  switch (mode) {
    case 'upper':
      return text.toUpperCase();
    case 'lower':
      return text.toLowerCase();
    case 'capitalize':
      return text.replace(/(^|\.\s+|!\s+|\?\s+|\n\s*)([a-záàâãéêíóôõúç])/gi, (_, prefix, char) =>
        prefix + char.toUpperCase()
      );
    case 'alternating':
      return text
        .split('')
        .map((char, i) => (i % 2 === 0 ? char.toLowerCase() : char.toUpperCase()))
        .join('');
    case 'title':
      return text.replace(
        /\S+/g,
        (word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
      );
    default:
      return text;
  }
}

const MODES: { key: CaseMode; label: string; example: string }[] = [
  { key: 'upper', label: 'MAIÚSCULAS', example: 'TEXTO DE EXEMPLO' },
  { key: 'lower', label: 'minúsculas', example: 'texto de exemplo' },
  { key: 'capitalize', label: 'Primeira Maiúscula', example: 'Texto de exemplo. Nova frase.' },
  { key: 'alternating', label: 'aLtErNaDo', example: 'tExTo dE eXeMpLo' },
  { key: 'title', label: 'Título', example: 'Texto De Exemplo' },
];

export default function MaiusculasMinusculasPage() {
  const [text, setText] = useState('');
  const [mode, setMode] = useState<CaseMode>('upper');
  const [copied, setCopied] = useState(false);

  const result = convertCase(text, mode);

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
            name: 'Conversor de Maiúsculas e Minúsculas - GeradorFacil',
            url: 'https://geradorfacil.com/ferramentas/maiusculas-minusculas',
            description: 'Converta textos para MAIÚSCULAS, minúsculas, Título e mais.',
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
                name: 'O que é conversão de caixa de texto?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Conversão de caixa (case) de texto é o processo de alterar entre letras maiúsculas e minúsculas. Inclui modos como TUDO MAIÚSCULO, tudo minúsculo, Título (cada palavra capitalizada), Primeira maiúscula (início de frases) e aLtErNaDo.',
                },
              },
              {
                '@type': 'Question',
                name: 'Acentos e caracteres especiais são preservados?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Sim! Nossa ferramenta preserva todos os acentos e caracteres especiais do português (á, é, í, ó, ú, ã, õ, ç) durante a conversão de caixa. A letra ç se torna Ç em maiúsculas, e assim por diante.',
                },
              },
              {
                '@type': 'Question',
                name: 'Qual a diferença entre Título e Primeira Maiúscula?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'No modo Título, a primeira letra de CADA palavra fica maiúscula (Ex: "Texto De Exemplo"). No modo Primeira Maiúscula, apenas a primeira letra de cada frase fica maiúscula (Ex: "Texto de exemplo. Nova frase.").',
                },
              },
            ],
          }),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"Como converter texto entre maiúsculas e minúsculas","description":"Passo a passo para usar o Maiúsculas e Minúsculas.","step":[{"@type":"HowToStep","position":1,"name":"Passo 1","text":"Cole ou digite o texto"},{"@type":"HowToStep","position":2,"name":"Passo 2","text":"Escolha o formato desejado"},{"@type":"HowToStep","position":3,"name":"Passo 3","text":"Veja o resultado convertido"},{"@type":"HowToStep","position":4,"name":"Passo 4","text":"Copie o texto transformado"}]}),
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[
          { name: 'Início', href: '/' },
          { name: 'Ferramentas', href: '/ferramentas' },
          { name: "Maiúsculas e Minúsculas", href: '/ferramentas/maiusculas-minusculas' },
        ]} />
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Conversor de Maiúsculas e Minúsculas
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Converta textos para MAIÚSCULAS, minúsculas, Título, Primeira Maiúscula e aLtErNaDo em tempo real.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={6}
            className="w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-4 py-3 text-base focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 resize-y"
            placeholder="Cole ou digite seu texto aqui..."
          />

          <div className="flex flex-wrap gap-2 mt-4">
            {MODES.map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setMode(key)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                  mode === key
                    ? 'bg-emerald-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {text && (
            <div className="mt-6">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Resultado ({MODES.find((m) => m.key === mode)?.label})
              </label>
              <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 min-h-[6rem]">
                <p className="text-gray-900 dark:text-white whitespace-pre-wrap break-words">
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
        </div>

        <div className="mt-10 prose prose-gray dark:prose-invert max-w-none">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Conversor de Maiúsculas e Minúsculas Online
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Nosso conversor de maiúsculas e minúsculas é uma ferramenta online gratuita que permite transformar a caixa do seu texto de forma instantânea. Seja para converter um texto inteiro para letras maiúsculas, transformar tudo em minúsculas, capitalizar títulos ou criar efeitos criativos com texto alternado, nossa ferramenta processa o texto em tempo real enquanto você digita.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            A conversão de caixa de texto é uma necessidade frequente para profissionais de diversas áreas. Designers precisam padronizar textos em layouts, programadores formatam strings, redatores ajustam títulos e cabeçalhos, e estudantes formatam trabalhos acadêmicos segundo normas específicas. Fazer isso manualmente é tedioso e propenso a erros — nossa ferramenta automatiza completamente o processo.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Modos de Conversão Disponíveis
          </h2>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-2">
            <li><strong>MAIÚSCULAS:</strong> Converte todas as letras para maiúsculas. Ideal para títulos, siglas, destaque em textos e formatação de cabeçalhos</li>
            <li><strong>minúsculas:</strong> Converte todas as letras para minúsculas. Útil para normalizar textos, criar URLs amigáveis e padronizar dados</li>
            <li><strong>Primeira Maiúscula:</strong> Capitaliza apenas a primeira letra de cada frase. Formato padrão para textos corridos, parágrafos e redações</li>
            <li><strong>aLtErNaDo:</strong> Alterna entre maiúsculas e minúsculas a cada caractere. Usado para efeito visual em memes, redes sociais e comunicação informal</li>
            <li><strong>Título:</strong> Capitaliza a primeira letra de cada palavra. Formato usado para títulos de artigos, livros, músicas e cabeçalhos</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Quando Usar Cada Modo
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            O modo MAIÚSCULAS é indicado para títulos de documentos oficiais, cabeçalhos de tabelas e siglas. O modo minúsculas é útil quando você recebe um texto todo em maiúsculas e precisa normalizá-lo. O modo Título segue a convenção de capitalização de títulos em português, ideal para cabeçalhos de seções e nomes próprios. O modo Primeira Maiúscula respeita a pontuação e capitaliza apenas o início de frases. E o modo Alternado é perfeito para aquele tom irônico nas redes sociais.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Perguntas Frequentes
          </h2>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Acentos são preservados na conversão?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Sim! Todos os acentos e caracteres especiais do português são preservados corretamente. A letra &quot;á&quot; se torna &quot;Á&quot; em maiúsculas, &quot;ç&quot; se torna &quot;Ç&quot;, e assim por diante. Nossa ferramenta respeita completamente as regras de acentuação da língua portuguesa.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">O texto é enviado para algum servidor?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Não. Todo o processamento é feito localmente no seu navegador. Seu texto nunca sai do seu dispositivo, garantindo total privacidade e segurança.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Existe limite de tamanho de texto?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Não há limite prático. A conversão é feita em tempo real no navegador, então funciona mesmo com textos muito longos. Para documentos extremamente grandes, pode haver um pequeno atraso na visualização.
          </p>
        </div>
      </div>
    </>
  );
}

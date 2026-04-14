'use client';

import { useState } from 'react';
import { Breadcrumbs } from '../../components/Breadcrumbs';

function removeAccents(text: string): string {
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

export default function RemoverAcentosPage() {
  const [text, setText] = useState('');
  const [copied, setCopied] = useState(false);

  const result = removeAccents(text);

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
            name: 'Remover Acentos de Texto - GeradorFacil',
            url: 'https://geradorfacil.com/ferramentas/remover-acentos',
            description: 'Remova acentos e caracteres especiais de textos em português online.',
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
                name: 'Como funciona a remoção de acentos?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'A ferramenta utiliza a normalização Unicode (NFD) para decompor caracteres acentuados em seus componentes base e diacríticos, removendo apenas os diacríticos. Assim, "á" se torna "a", "ç" se torna "c", mantendo o texto legível.',
                },
              },
              {
                '@type': 'Question',
                name: 'Quais acentos são removidos?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Todos os diacríticos são removidos: acentos agudos (á, é, í, ó, ú), circunflexos (â, ê, ô), til (ã, õ), cedilha (ç), grave (à), trema (ü) e qualquer outro diacrítico Unicode.',
                },
              },
              {
                '@type': 'Question',
                name: 'Para que serve remover acentos de um texto?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'É útil para criar URLs amigáveis (slugs), nomes de arquivos compatíveis, buscas em bancos de dados sem acento, normalização de dados, e sistemas que não suportam caracteres acentuados.',
                },
              },
            ],
          }),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"Como remover acentos de texto","description":"Passo a passo para usar o Remover Acentos.","step":[{"@type":"HowToStep","position":1,"name":"Passo 1","text":"Cole ou digite o texto com acentos"},{"@type":"HowToStep","position":2,"name":"Passo 2","text":"A remoção é instantânea"},{"@type":"HowToStep","position":3,"name":"Passo 3","text":"Visualize o texto sem acentuação"},{"@type":"HowToStep","position":4,"name":"Passo 4","text":"Copie o resultado para usar"}]}),
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[
          { name: 'Início', href: '/' },
          { name: 'Ferramentas', href: '/ferramentas' },
          { name: "Remover Acentos", href: '/ferramentas/remover-acentos' },
        ]} />
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Remover Acentos de Texto
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Remova acentos e caracteres especiais de textos em português. Transforme á, é, í, ó, ú, ã, õ, ç em caracteres sem acento.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Texto original
              </label>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows={10}
                className="w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-4 py-3 text-base focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 resize-y"
                placeholder="Cole ou digite seu texto com acentos aqui..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Texto sem acentos
              </label>
              <div className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 px-4 py-3 text-base min-h-[15.5rem] whitespace-pre-wrap break-words text-gray-900 dark:text-white">
                {result || <span className="text-gray-400">O resultado aparecerá aqui...</span>}
              </div>
            </div>
          </div>

          {text && (
            <div className="mt-4 flex flex-wrap items-center gap-4">
              <button
                onClick={copyResult}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2.5 px-6 rounded-xl transition-colors text-sm"
              >
                {copied ? 'Copiado!' : 'Copiar resultado'}
              </button>
              <div className="text-sm text-gray-500 dark:text-gray-400">
                {text.length - result.length === 0
                  ? 'Nenhum acento encontrado'
                  : `${text.length !== result.length ? text.split('').filter((c, i) => c !== result[i]).length : 0} acento(s) removido(s)`}
              </div>
            </div>
          )}
        </div>

        <div className="mt-10 prose prose-gray dark:prose-invert max-w-none">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Remover Acentos de Texto Online
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Nossa ferramenta de remoção de acentos transforma textos em português removendo todos os diacríticos e caracteres especiais de forma instantânea. Utilizando a normalização Unicode (NFD), a ferramenta decompõe caracteres acentuados em seus componentes base, removendo apenas as marcas diacríticas e preservando as letras originais. Assim, &quot;à&quot; se torna &quot;a&quot;, &quot;ç&quot; se torna &quot;c&quot;, &quot;ñ&quot; se torna &quot;n&quot;, mantendo o texto completamente legível.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            A remoção de acentos é uma operação fundamental em diversas áreas da tecnologia e do processamento de texto. Embora os acentos sejam essenciais para a correta escrita e leitura do português, existem contextos técnicos em que sua presença pode causar problemas de compatibilidade ou dificultar operações de busca e comparação.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Quando Remover Acentos é Necessário?
          </h2>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-2">
            <li><strong>URLs e slugs:</strong> URLs não devem conter acentos. Ao criar links amigáveis para páginas web, os acentos precisam ser removidos (ex: &quot;programação&quot; → &quot;programacao&quot;)</li>
            <li><strong>Nomes de arquivos:</strong> Muitos sistemas operacionais e serviços de armazenamento em nuvem podem ter problemas com acentos em nomes de arquivos</li>
            <li><strong>Bancos de dados:</strong> Normalizar textos removendo acentos facilita buscas e comparações, especialmente quando o banco de dados não suporta collation Unicode</li>
            <li><strong>Sistemas legados:</strong> Sistemas antigos que não suportam UTF-8 podem exibir caracteres acentuados de forma incorreta</li>
            <li><strong>E-mail marketing:</strong> Alguns clientes de e-mail antigos podem não renderizar acentos corretamente em linhas de assunto</li>
            <li><strong>Usernames e handles:</strong> A maioria das plataformas não permite acentos em nomes de usuário</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Como Funciona Tecnicamente
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            A remoção de acentos utiliza o método de normalização Unicode NFD (Canonical Decomposition). Nesse processo, um caractere como &quot;á&quot; é decomposto em dois componentes: a letra base &quot;a&quot; e o diacrítico combinante &quot;acento agudo&quot;. Em seguida, uma expressão regular remove todos os diacríticos combinantes (faixa Unicode U+0300 a U+036F), deixando apenas as letras base. Esse método é confiável e funciona com qualquer idioma que use diacríticos.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Caracteres Suportados
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Nossa ferramenta remove todos os tipos de diacríticos encontrados no português e em outros idiomas: acentos agudos (á, é, í, ó, ú), acentos circunflexos (â, ê, ô), til (ã, õ), cedilha (ç), acento grave (à), trema (ü), e qualquer outro diacrítico Unicode. A ferramenta também funciona com caracteres acentuados de outros idiomas, como francês, espanhol, alemão e italiano.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Perguntas Frequentes
          </h2>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">A cedilha (ç) é removida?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Sim. O caractere &quot;ç&quot; é normalizado para &quot;c&quot; e &quot;Ç&quot; para &quot;C&quot;. A cedilha é tratada como um diacrítico combinante na normalização NFD, sendo removida junto com os demais acentos.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Números e símbolos são afetados?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Não. A ferramenta remove apenas diacríticos (acentos). Números, pontuação, símbolos especiais e espaços são mantidos exatamente como no texto original.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Meu texto é processado no servidor?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Não. Todo o processamento é feito localmente no seu navegador usando JavaScript. Seu texto nunca é enviado para nenhum servidor, garantindo total privacidade.
          </p>
        </div>
      </div>
    </>
  );
}

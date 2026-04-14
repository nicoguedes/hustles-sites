'use client';

import { useState } from 'react';
import { Breadcrumbs } from '../../components/Breadcrumbs';

type SortOrder = 'asc' | 'desc';

function sortText(
  text: string,
  order: SortOrder,
  caseSensitive: boolean,
  removeDuplicates: boolean,
  removeEmpty: boolean
): string {
  let lines = text.split('\n');

  if (removeEmpty) {
    lines = lines.filter((line) => line.trim().length > 0);
  }

  if (removeDuplicates) {
    const seen = new Set<string>();
    lines = lines.filter((line) => {
      const key = caseSensitive ? line : line.toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }

  lines.sort((a, b) => {
    const valA = caseSensitive ? a : a.toLowerCase();
    const valB = caseSensitive ? b : b.toLowerCase();
    const cmp = valA.localeCompare(valB, 'pt-BR');
    return order === 'desc' ? -cmp : cmp;
  });

  return lines.join('\n');
}

export default function OrdemAlfabeticaPage() {
  const [text, setText] = useState('');
  const [order, setOrder] = useState<SortOrder>('asc');
  const [caseSensitive, setCaseSensitive] = useState(false);
  const [removeDuplicates, setRemoveDuplicates] = useState(false);
  const [removeEmpty, setRemoveEmpty] = useState(true);
  const [copied, setCopied] = useState(false);

  const result = text ? sortText(text, order, caseSensitive, removeDuplicates, removeEmpty) : '';
  const lineCount = text ? text.split('\n').filter((l) => l.trim()).length : 0;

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
            name: 'Ordenar em Ordem Alfabética - GeradorFacil',
            url: 'https://geradorfacil.com/ferramentas/ordem-alfabetica',
            description: 'Ordene listas de palavras e nomes em ordem alfabética online.',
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
                name: 'Como funciona a ordenação alfabética?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'A ferramenta ordena cada linha do texto em ordem alfabética usando a comparação de localidade brasileira (pt-BR), que respeita a ordem correta dos caracteres acentuados na língua portuguesa.',
                },
              },
              {
                '@type': 'Question',
                name: 'Acentos afetam a ordem?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'A ferramenta usa a comparação de localidade pt-BR, que trata caracteres acentuados de forma inteligente. Por exemplo, "á" é considerado equivalente a "a" para fins de ordenação, seguindo as convenções da língua portuguesa.',
                },
              },
              {
                '@type': 'Question',
                name: 'Posso remover duplicatas ao ordenar?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Sim! Ative a opção "Remover duplicatas" para eliminar linhas repetidas automaticamente durante a ordenação. Você pode escolher se a comparação de duplicatas deve ser sensível a maiúsculas/minúsculas.',
                },
              },
            ],
          }),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"Como ordenar uma lista em ordem alfabética","description":"Passo a passo para usar o Ordem Alfabética.","step":[{"@type":"HowToStep","position":1,"name":"Passo 1","text":"Cole sua lista, uma palavra por linha"},{"@type":"HowToStep","position":2,"name":"Passo 2","text":"Escolha a ordem (crescente ou decrescente)"},{"@type":"HowToStep","position":3,"name":"Passo 3","text":"Configure as opções de remoção de duplicatas"},{"@type":"HowToStep","position":4,"name":"Passo 4","text":"Copie a lista ordenada"}]}),
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[
          { name: 'Início', href: '/' },
          { name: 'Ferramentas', href: '/ferramentas' },
          { name: "Ordem Alfabética", href: '/ferramentas/ordem-alfabetica' },
        ]} />
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Ordenar em Ordem Alfabética
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Ordene listas de palavras, nomes ou itens em ordem alfabética. Um item por linha.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Lista original ({lineCount} {lineCount === 1 ? 'item' : 'itens'})
              </label>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows={12}
                className="w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-4 py-3 text-base focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 resize-y"
                placeholder={"Banana\nAbacaxi\nMaçã\nLaranja\nUva"}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Lista ordenada
              </label>
              <div className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 px-4 py-3 text-base min-h-[19rem] whitespace-pre-wrap break-words text-gray-900 dark:text-white">
                {result || <span className="text-gray-400">O resultado aparecerá aqui...</span>}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 mt-4">
            <div className="flex items-center gap-2">
              <label className="text-sm text-gray-700 dark:text-gray-300">Ordem:</label>
              <select
                value={order}
                onChange={(e) => setOrder(e.target.value as SortOrder)}
                className="rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-1.5 text-sm focus:ring-2 focus:ring-emerald-500"
              >
                <option value="asc">A → Z (Crescente)</option>
                <option value="desc">Z → A (Decrescente)</option>
              </select>
            </div>
            <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
              <input
                type="checkbox"
                checked={caseSensitive}
                onChange={(e) => setCaseSensitive(e.target.checked)}
                className="rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
              />
              Diferenciar maiúsculas/minúsculas
            </label>
            <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
              <input
                type="checkbox"
                checked={removeDuplicates}
                onChange={(e) => setRemoveDuplicates(e.target.checked)}
                className="rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
              />
              Remover duplicatas
            </label>
            <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
              <input
                type="checkbox"
                checked={removeEmpty}
                onChange={(e) => setRemoveEmpty(e.target.checked)}
                className="rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
              />
              Remover linhas vazias
            </label>
          </div>

          {result && (
            <div className="mt-4">
              <button
                onClick={copyResult}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2.5 px-6 rounded-xl transition-colors text-sm"
              >
                {copied ? 'Copiado!' : 'Copiar resultado'}
              </button>
            </div>
          )}
        </div>

        <div className="mt-10 prose prose-gray dark:prose-invert max-w-none">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Ordenar Texto em Ordem Alfabética Online
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Nossa ferramenta de ordenação alfabética permite organizar qualquer lista de palavras, nomes, itens ou frases em ordem alfabética de forma instantânea. Basta colar sua lista (um item por linha) e o resultado ordenado aparece em tempo real. A ferramenta utiliza a localidade brasileira (pt-BR) para a comparação, garantindo que caracteres acentuados sejam ordenados corretamente segundo as regras do português.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            Ordenar listas manualmente é uma tarefa tediosa e propensa a erros, especialmente quando se trata de listas longas. Nossa ferramenta automatiza completamente esse processo, processando centenas ou milhares de itens em milissegundos. Além da ordenação básica, oferecemos opções avançadas como remoção de duplicatas, remoção de linhas vazias e diferenciação entre maiúsculas e minúsculas.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Quando Usar a Ordenação Alfabética
          </h2>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-2">
            <li><strong>Listas de nomes:</strong> Organize listas de presença, listas de convidados, listas de alunos ou funcionários em ordem alfabética</li>
            <li><strong>Glossários e índices:</strong> Crie glossários, índices remissivos e listas de termos técnicos ordenados</li>
            <li><strong>Bibliografias:</strong> Ordene referências bibliográficas por autor conforme normas ABNT</li>
            <li><strong>Inventários:</strong> Organize listas de produtos, materiais, ingredientes ou itens de estoque</li>
            <li><strong>Dados para importação:</strong> Prepare listas de dados para importação em planilhas, bancos de dados ou outros sistemas</li>
            <li><strong>Listas de tarefas:</strong> Organize tarefas, prioridades ou itens de checklist em ordem alfabética para facilitar a busca</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Opções Disponíveis
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            A ferramenta oferece diversas opções para personalizar a ordenação:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-2">
            <li><strong>Crescente/Decrescente:</strong> Ordene de A a Z (crescente) ou de Z a A (decrescente)</li>
            <li><strong>Sensibilidade a maiúsculas:</strong> Quando ativada, letras maiúsculas são tratadas separadamente das minúsculas. Quando desativada (padrão), &quot;Ana&quot; e &quot;ana&quot; são consideradas iguais</li>
            <li><strong>Remover duplicatas:</strong> Elimina automaticamente itens repetidos na lista, mantendo apenas a primeira ocorrência</li>
            <li><strong>Remover linhas vazias:</strong> Remove linhas em branco que possam estar presentes na lista (ativado por padrão)</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Tratamento de Acentos
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Uma das maiores vantagens da nossa ferramenta é o tratamento correto de caracteres acentuados. Utilizando o método localeCompare com a localidade pt-BR, a ordenação segue as regras do português brasileiro. Isso significa que &quot;água&quot; é ordenada junto com palavras que começam com &quot;a&quot;, não separadamente. Caracteres como ã, á, â, à, é, ê, í, ó, ô, õ, ú e ç são todos tratados de forma inteligente e correta.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Perguntas Frequentes
          </h2>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Existe limite de itens?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Não há limite prático. A ordenação é feita no navegador usando algoritmos otimizados de JavaScript, podendo processar milhares de itens sem problemas. Para listas extremamente longas (dezenas de milhares), pode haver um pequeno atraso na atualização em tempo real.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">A ferramenta ordena números corretamente?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            A ordenação é alfabética (lexicográfica), não numérica. Isso significa que &quot;2&quot; vem depois de &quot;10&quot; em ordem alfabética. Para ordenação numérica, recomendamos usar uma planilha. No entanto, se seus números tiverem o mesmo número de dígitos (01, 02, 10), a ordenação alfabética coincide com a numérica.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Meus dados são enviados para algum servidor?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Não. Todo o processamento é feito localmente no seu navegador. Seus dados nunca saem do seu dispositivo, garantindo total privacidade e segurança.
          </p>
        </div>
      </div>
    </>
  );
}

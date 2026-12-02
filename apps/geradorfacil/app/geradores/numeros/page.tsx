'use client';

import { useState, useCallback, useEffect } from 'react';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { FaqList, type FaqLdItem } from '../../components/FaqList';
import { copyText } from '../../lib/clipboard';
import { sampleUnique } from '../../lib/random';

function generateNumbers(
  min: number,
  max: number,
  qty: number,
  allowDuplicates: boolean,
  sort: boolean
): number[] {
  const lo = Math.ceil(Math.min(min, max));
  const hi = Math.floor(Math.max(min, max));
  const range = hi - lo + 1;
  if (!Number.isFinite(range) || range <= 0) return [];
  const n = Math.max(1, Math.floor(qty) || 1);
  let results: number[];

  if (!allowDuplicates) {
    // Amostragem sem repetição que não aloca o intervalo inteiro (ex.: 1 a 1 bilhão).
    results = sampleUnique(lo, hi, n);
  } else {
    results = [];
    for (let i = 0; i < n; i++) {
      results.push(Math.floor(Math.random() * range) + lo);
    }
  }

  if (sort) results.sort((a, b) => a - b);
  return results;
}

// Perguntas do JSON-LD FAQPage — também exibidas na página via <FaqList />.
const FAQ_LD: FaqLdItem[] = [
    {
      '@type': 'Question',
      name: 'Os números gerados são realmente aleatórios?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Os números são gerados usando o Math.random() do JavaScript, que produz números pseudoaleatórios. Para a maioria dos usos (jogos, sorteios informais, testes), essa aleatoriedade é suficiente. Para aplicações criptográficas, recomenda-se o uso de geradores criptográficos.',
      },
    },
    {
      '@type': 'Question',
      name: 'Qual o intervalo máximo que posso usar?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Você pode definir qualquer intervalo com números inteiros. O gerador funciona com valores positivos e negativos, desde que o valor mínimo seja menor que o máximo.',
      },
    },
    {
      '@type': 'Question',
      name: 'Posso gerar números sem repetição?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sim! Basta desativar a opção "Permitir duplicatas". Nesse caso, a quantidade máxima será limitada ao tamanho do intervalo (diferença entre máximo e mínimo + 1).',
      },
    },
];

export default function GeradorNumerosPage() {
  const [min, setMin] = useState(1);
  const [max, setMax] = useState(100);
  const [qty, setQty] = useState(1);
  const [allowDuplicates, setAllowDuplicates] = useState(true);
  const [sort, setSort] = useState(false);
  const [numbers, setNumbers] = useState<number[]>([]);
  const [copied, setCopied] = useState(false);

  const generate = useCallback(() => {
    if (min > max) return;
    setNumbers(generateNumbers(min, max, qty, allowDuplicates, sort));
    setCopied(false);
  }, [min, max, qty, allowDuplicates, sort]);

  useEffect(() => {
    setNumbers(generateNumbers(1, 100, 1, true, false));
  }, []);

  const copyAll = () => {
    copyText(numbers.join(', '));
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
            name: 'Gerador de Números Aleatórios - GeradorFacil',
            url: 'https://geradorfacil.com/geradores/numeros',
            description: 'Gere números aleatórios com intervalo e quantidade personalizáveis.',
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
          __html: JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"Como gerar números aleatórios","description":"Passo a passo para usar o Gerador de Números.","step":[{"@type":"HowToStep","position":1,"name":"Passo 1","text":"Defina o intervalo mínimo e máximo"},{"@type":"HowToStep","position":2,"name":"Passo 2","text":"Escolha a quantidade"},{"@type":"HowToStep","position":3,"name":"Passo 3","text":"Configure ordenação e duplicatas se desejar"},{"@type":"HowToStep","position":4,"name":"Passo 4","text":"Clique em \"Gerar Números\""}]}),
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[
          { name: 'Início', href: '/' },
          { name: 'Geradores', href: '/geradores' },
          { name: "Gerador de Números", href: '/geradores/numeros' },
        ]} />
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Gerador de Números Aleatórios
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Gere números aleatórios com intervalo personalizado, controle de duplicatas e ordenação.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Valor mínimo
              </label>
              <input
                type="number"
                value={min}
                onChange={(e) => setMin(Math.trunc(Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-4 py-2.5 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Valor máximo
              </label>
              <input
                type="number"
                value={max}
                onChange={(e) => setMax(Math.trunc(Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-4 py-2.5 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Quantidade
              </label>
              <input
                type="number"
                min={1}
                max={1000}
                value={qty}
                onChange={(e) => setQty(Math.min(1000, Math.max(1, Number(e.target.value))))}
                className="w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-4 py-2.5 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-4 mb-6">
            <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
              <input
                type="checkbox"
                checked={allowDuplicates}
                onChange={(e) => setAllowDuplicates(e.target.checked)}
                className="rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
              />
              Permitir duplicatas
            </label>
            <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
              <input
                type="checkbox"
                checked={sort}
                onChange={(e) => setSort(e.target.checked)}
                className="rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
              />
              Ordenar resultados
            </label>
          </div>

          <button
            onClick={generate}
            className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2.5 px-8 rounded-xl transition-colors"
          >
            Gerar Números
          </button>

          {numbers.length > 0 && (
            <div className="mt-6">
              <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4">
                <div className="flex flex-wrap gap-2">
                  {numbers.map((num, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center justify-center min-w-[3rem] bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg px-3 py-2 text-lg font-mono font-bold text-emerald-600 dark:text-emerald-400"
                    >
                      {num}
                    </span>
                  ))}
                </div>
              </div>
              <button
                onClick={copyAll}
                className="mt-3 text-sm text-emerald-600 dark:text-emerald-400 hover:underline"
              >
                {copied ? 'Copiado!' : 'Copiar números'}
              </button>
            </div>
          )}
        </div>

        <div className="mt-10 prose prose-gray dark:prose-invert max-w-none">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Gerador de Números Aleatórios Online
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Nosso gerador de números aleatórios é uma ferramenta versátil e gratuita que permite criar sequências de números dentro de qualquer intervalo que você definir. Seja para sorteios, jogos, estudos estatísticos ou testes de software, a ferramenta oferece controle total sobre os parâmetros de geração, incluindo valor mínimo e máximo, quantidade de números, controle de duplicatas e ordenação automática dos resultados.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            A geração de números aleatórios é uma operação fundamental em muitas áreas da computação e do cotidiano. Desde a simulação de eventos probabilísticos até a criação de chaves de criptografia, números aleatórios estão presentes em praticamente todos os sistemas digitais modernos. Nossa ferramenta torna esse processo simples e acessível para qualquer pessoa.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Usos Comuns para Números Aleatórios
          </h2>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-2">
            <li><strong>Sorteios e rifas:</strong> Gere números para sorteios de prêmios, rifas beneficentes ou brindes em eventos</li>
            <li><strong>Jogos de tabuleiro:</strong> Substitua dados físicos por números aleatórios digitais para jogos que exigem aleatoriedade</li>
            <li><strong>Estudos estatísticos:</strong> Crie amostras aleatórias para pesquisas e experimentos científicos</li>
            <li><strong>Educação:</strong> Professores podem gerar números para exercícios de matemática, probabilidade e estatística</li>
            <li><strong>Testes de software:</strong> Desenvolvedores usam números aleatórios para testes automatizados e simulações</li>
            <li><strong>Loterias informais:</strong> Escolha números para apostas em loterias como Mega-Sena, Lotofácil e Quina</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Opções Disponíveis
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Nossa ferramenta oferece diversas opções para personalizar a geração de números. Você pode definir o intervalo exato (valores mínimo e máximo), escolher quantos números deseja gerar de uma vez, decidir se duplicatas são permitidas e optar pela ordenação automática dos resultados. Quando duplicatas são desabilitadas, o gerador garante que cada número apareça apenas uma vez, funcionando como um sorteio sem reposição.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Perguntas Frequentes
          </h2>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Os números são realmente aleatórios?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Nosso gerador usa o mecanismo de aleatoriedade nativo do navegador (pseudoaleatório), que é perfeitamente adequado para sorteios, jogos e uso geral. Para aplicações que exigem aleatoriedade criptográfica, recomendamos geradores baseados em APIs criptográficas.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Posso gerar números negativos?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Sim! Basta definir o valor mínimo como um número negativo. Por exemplo, de -50 a 50 gerará números nesse intervalo. O gerador trabalha com qualquer combinação de valores inteiros.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Qual a quantidade máxima de números que posso gerar?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Você pode gerar até 1.000 números por vez. Se a opção de duplicatas estiver desabilitada, a quantidade máxima será limitada pelo tamanho do intervalo definido (máximo menos mínimo + 1).
          </p>
        </div>
        <FaqList items={FAQ_LD} />
      </div>
    </>
  );
}

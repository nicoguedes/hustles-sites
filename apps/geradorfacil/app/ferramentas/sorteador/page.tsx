'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { Breadcrumbs } from '../../components/Breadcrumbs';

export default function SorteadorPage() {
  const [min, setMin] = useState(1);
  const [max, setMax] = useState(60);
  const [qty, setQty] = useState(6);
  const [drawn, setDrawn] = useState<number[]>([]);
  const [animating, setAnimating] = useState(false);
  const [currentDisplay, setCurrentDisplay] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const draw = useCallback(() => {
    if (min > max) return;
    const range = max - min + 1;
    const actualQty = Math.min(qty, range);

    const pool = Array.from({ length: range }, (_, i) => min + i);
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    const results = pool.slice(0, actualQty).sort((a, b) => a - b);

    setDrawn([]);
    setAnimating(true);
    setCopied(false);

    let idx = 0;
    if (intervalRef.current) clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      // Show random flicker before revealing
      let flickerCount = 0;
      const flickerInterval = setInterval(() => {
        setCurrentDisplay(Math.floor(Math.random() * range) + min);
        flickerCount++;
        if (flickerCount >= 8) {
          clearInterval(flickerInterval);
          setCurrentDisplay(null);
          setDrawn((prev) => [...prev, results[idx]]);
          idx++;
          if (idx >= results.length) {
            if (intervalRef.current) clearInterval(intervalRef.current);
            setAnimating(false);
          }
        }
      }, 50);
    }, 600);
  }, [min, max, qty]);

  useEffect(() => {
    // Pre-generate on load
    const range = 60;
    const pool = Array.from({ length: range }, (_, i) => 1 + i);
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    setDrawn(pool.slice(0, 6).sort((a, b) => a - b));
  }, []);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const copyAll = () => {
    navigator.clipboard.writeText(drawn.join(', '));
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
            name: 'Sorteador de Números - GeradorFacil',
            url: 'https://geradorfacil.com/ferramentas/sorteador',
            description: 'Sorteie números aleatórios com animação. Ideal para rifas e sorteios.',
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
                name: 'O sorteador garante que não haja números repetidos?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Sim! Nosso sorteador funciona no estilo loteria: cada número só pode ser sorteado uma vez. Isso garante resultados justos e sem repetição.',
                },
              },
              {
                '@type': 'Question',
                name: 'Posso usar o sorteador para rifas?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Sim, o sorteador é ideal para rifas. Basta definir o número mínimo e máximo das cartelas e a quantidade de vencedores que deseja sortear.',
                },
              },
              {
                '@type': 'Question',
                name: 'A animação do sorteio pode ser desativada?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Atualmente a animação é parte da experiência do sorteio, simulando o suspense de uma loteria real. Os números são revelados um a um com efeito visual.',
                },
              },
            ],
          }),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"Como sortear números aleatórios","description":"Passo a passo para usar o Sorteador de Números.","step":[{"@type":"HowToStep","position":1,"name":"Passo 1","text":"Defina o intervalo de números"},{"@type":"HowToStep","position":2,"name":"Passo 2","text":"Escolha quantos sortear"},{"@type":"HowToStep","position":3,"name":"Passo 3","text":"Clique em \"Sortear\" para iniciar"},{"@type":"HowToStep","position":4,"name":"Passo 4","text":"Veja o resultado animado e copie"}]}),
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[
          { name: 'Início', href: '/' },
          { name: 'Calculadoras', href: '/calculadoras' },
          { name: "Sorteador de Números", href: '/ferramentas/sorteador' },
        ]} />
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Sorteador de Números
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Sorteie números aleatórios sem repetição com animação. Ideal para rifas, bingos e sorteios.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                De
              </label>
              <input
                type="number"
                value={min}
                onChange={(e) => setMin(Number(e.target.value))}
                className="w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-4 py-2.5 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Até
              </label>
              <input
                type="number"
                value={max}
                onChange={(e) => setMax(Number(e.target.value))}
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
                max={100}
                value={qty}
                onChange={(e) => setQty(Math.min(100, Math.max(1, Number(e.target.value))))}
                className="w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-4 py-2.5 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              />
            </div>
          </div>

          <button
            onClick={draw}
            disabled={animating}
            className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white font-semibold py-2.5 px-8 rounded-xl transition-colors"
          >
            {animating ? 'Sorteando...' : 'Sortear'}
          </button>

          {(drawn.length > 0 || currentDisplay !== null) && (
            <div className="mt-6">
              {currentDisplay !== null && (
                <div className="flex justify-center mb-4">
                  <span className="inline-flex items-center justify-center w-20 h-20 bg-emerald-100 dark:bg-emerald-900 border-2 border-emerald-500 rounded-2xl text-3xl font-bold text-emerald-600 dark:text-emerald-400 animate-pulse">
                    {currentDisplay}
                  </span>
                </div>
              )}
              <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4">
                <div className="flex flex-wrap gap-3 justify-center">
                  {drawn.map((num, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center justify-center w-14 h-14 bg-emerald-600 dark:bg-emerald-500 rounded-full text-xl font-bold text-white shadow-lg"
                    >
                      {num}
                    </span>
                  ))}
                </div>
              </div>
              {!animating && drawn.length > 0 && (
                <button
                  onClick={copyAll}
                  className="mt-3 text-sm text-emerald-600 dark:text-emerald-400 hover:underline"
                >
                  {copied ? 'Copiado!' : 'Copiar números'}
                </button>
              )}
            </div>
          )}
        </div>

        <div className="mt-10 prose prose-gray dark:prose-invert max-w-none">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Sorteador de Números Online com Animação
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Nosso sorteador de números online é a ferramenta ideal para realizar sorteios justos e transparentes. Com uma animação envolvente que simula o suspense de uma loteria real, cada número é revelado individualmente, criando uma experiência emocionante para todos os participantes. O sorteador funciona no estilo loteria: cada número só pode ser sorteado uma vez, garantindo resultados sem repetição.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            A ferramenta é completamente gratuita e funciona diretamente no seu navegador, sem necessidade de instalação ou cadastro. Todo o processamento é feito localmente no seu dispositivo, garantindo rapidez e privacidade. Basta definir o intervalo e a quantidade de números, e o sorteador faz o resto.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Situações Ideais para Usar o Sorteador
          </h2>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-2">
            <li><strong>Rifas e sorteios:</strong> Realize sorteios de prêmios de forma justa e transparente com números únicos</li>
            <li><strong>Bingos:</strong> Use como gerador de números para bingos em festas, eventos e confraternizações</li>
            <li><strong>Loterias informais:</strong> Simule sorteios no estilo Mega-Sena (1-60, 6 números) ou Lotofácil (1-25, 15 números)</li>
            <li><strong>Sala de aula:</strong> Professores podem sortear alunos para apresentações, grupos ou atividades</li>
            <li><strong>Decisões aleatórias:</strong> Quando precisa escolher de forma imparcial entre opções numeradas</li>
            <li><strong>Jogos:</strong> Substitua dados e roletas por sorteios digitais em jogos de tabuleiro e brincadeiras</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Como Funciona o Sorteio
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            O algoritmo do sorteador utiliza o método de embaralhamento Fisher-Yates, um dos algoritmos mais confiáveis para gerar permutações aleatórias. Primeiro, todos os números do intervalo definido são listados. Em seguida, o algoritmo embaralha essa lista de forma aleatória e seleciona a quantidade desejada de números. Esse método garante que cada número tem exatamente a mesma probabilidade de ser sorteado, resultando em um sorteio justo.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            Os números sorteados são apresentados em ordem crescente para facilitar a visualização e comparação. A animação revela cada número com um efeito de &quot;giro&quot;, mostrando números aleatórios antes de parar no resultado final, criando suspense e emoção.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Perguntas Frequentes
          </h2>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">O sorteio é justo?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Sim. Utilizamos o algoritmo Fisher-Yates, que garante distribuição uniforme. Cada número no intervalo tem exatamente a mesma probabilidade de ser sorteado, sem viés ou tendência.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Posso sortear números para a Mega-Sena?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Sim! Basta configurar o intervalo de 1 a 60 e a quantidade para 6 números. Os resultados serão exibidos em ordem crescente, exatamente como nos resultados oficiais. Para Lotofácil, use de 1 a 25 com 15 números.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Os dados do sorteio ficam salvos?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Não. Cada sorteio é independente e os resultados não são armazenados em nenhum servidor. Recomendamos copiar os números sorteados ou fazer uma captura de tela se precisar registrar o resultado.
          </p>
        </div>
      </div>
    </>
  );
}

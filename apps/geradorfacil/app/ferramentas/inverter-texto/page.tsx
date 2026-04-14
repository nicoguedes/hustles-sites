'use client';

import { useState } from 'react';
import { Breadcrumbs } from '../../components/Breadcrumbs';

type ReverseMode = 'characters' | 'words' | 'lines';

function reverseText(text: string, mode: ReverseMode): string {
  switch (mode) {
    case 'characters':
      return text.split('').reverse().join('');
    case 'words':
      return text
        .split('\n')
        .map((line) => line.split(/(\s+)/).reverse().join(''))
        .join('\n');
    case 'lines':
      return text.split('\n').reverse().join('\n');
    default:
      return text;
  }
}

const MODES: { key: ReverseMode; label: string; description: string }[] = [
  { key: 'characters', label: 'Inverter Caracteres', description: 'Inverte cada caractere do texto' },
  { key: 'words', label: 'Inverter Palavras', description: 'Inverte a ordem das palavras em cada linha' },
  { key: 'lines', label: 'Inverter Linhas', description: 'Inverte a ordem das linhas' },
];

export default function InverterTextoPage() {
  const [text, setText] = useState('');
  const [mode, setMode] = useState<ReverseMode>('characters');
  const [copied, setCopied] = useState(false);

  const result = reverseText(text, mode);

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
            name: 'Inverter Texto Online - GeradorFacil',
            url: 'https://geradorfacil.com/ferramentas/inverter-texto',
            description: 'Inverta textos, palavras e linhas online gratuitamente.',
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
                name: 'Para que serve inverter texto?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Inverter texto é útil para brincadeiras e desafios, criptografia simples (cifra de espelho), criação de efeitos visuais em redes sociais, verificação de palíndromos, e como ferramenta auxiliar em programação e processamento de dados.',
                },
              },
              {
                '@type': 'Question',
                name: 'Qual a diferença entre inverter caracteres, palavras e linhas?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Inverter caracteres espelha cada letra (abc → cba). Inverter palavras muda a ordem das palavras mantendo as letras (olá mundo → mundo olá). Inverter linhas reordena as linhas do texto de baixo para cima.',
                },
              },
              {
                '@type': 'Question',
                name: 'Acentos são preservados ao inverter?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Sim! Todos os acentos e caracteres especiais são preservados na inversão. A ferramenta trabalha com cada caractere Unicode individualmente, mantendo acentos e diacríticos intactos.',
                },
              },
            ],
          }),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"Como inverter um texto","description":"Passo a passo para usar o Inverter Texto.","step":[{"@type":"HowToStep","position":1,"name":"Passo 1","text":"Cole ou digite o texto original"},{"@type":"HowToStep","position":2,"name":"Passo 2","text":"Escolha o tipo de inversão"},{"@type":"HowToStep","position":3,"name":"Passo 3","text":"Veja o resultado invertido"},{"@type":"HowToStep","position":4,"name":"Passo 4","text":"Copie o texto resultante"}]}),
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[
          { name: 'Início', href: '/' },
          { name: 'Ferramentas', href: '/ferramentas' },
          { name: "Inverter Texto", href: '/ferramentas/inverter-texto' },
        ]} />
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Inverter Texto
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Inverta textos ao contrário: caracteres, palavras ou linhas. Ferramenta online gratuita com resultado em tempo real.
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
                Resultado ({MODES.find((m) => m.key === mode)?.description})
              </label>
              <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 min-h-[6rem]">
                <p className="text-gray-900 dark:text-white whitespace-pre-wrap break-words font-mono">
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
            Inverter Texto Online — Espelhe Palavras e Frases
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Nossa ferramenta de inversão de texto permite espelhar qualquer texto de três formas diferentes: por caracteres, por palavras ou por linhas. A conversão é feita em tempo real enquanto você digita, sem necessidade de clicar em botões de processamento. Basta selecionar o modo desejado e o resultado aparece instantaneamente.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            Inverter texto é uma operação simples mas surpreendentemente útil em diversas situações. Desde brincadeiras e desafios entre amigos até aplicações mais técnicas como verificação de palíndromos, processamento de dados e criptografia básica, a inversão de texto é uma ferramenta versátil que todo mundo precisa em algum momento.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Modos de Inversão
          </h2>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-2">
            <li><strong>Inverter Caracteres:</strong> Espelha completamente o texto, invertendo a posição de cada caractere. &quot;Olá Mundo&quot; se torna &quot;odnuM álO&quot;. É o modo clássico de inversão de texto</li>
            <li><strong>Inverter Palavras:</strong> Mantém cada palavra intacta, mas inverte a ordem em que aparecem na linha. &quot;O gato preto&quot; se torna &quot;preto gato O&quot;. Cada linha é processada independentemente</li>
            <li><strong>Inverter Linhas:</strong> Mantém cada linha intacta, mas inverte a ordem das linhas no texto. A última linha passa a ser a primeira e vice-versa. Ideal para reverter listas e sequências</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Aplicações Práticas
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            A inversão de texto tem diversas aplicações no dia a dia e em contextos profissionais:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-2">
            <li><strong>Palíndromos:</strong> Verifique rapidamente se uma palavra ou frase é um palíndromo comparando o original com a versão invertida</li>
            <li><strong>Redes sociais:</strong> Crie mensagens criativas e enigmáticas usando texto invertido para chamar a atenção</li>
            <li><strong>Jogos e desafios:</strong> Escreva mensagens secretas que só podem ser lidas ao contrário para brincadeiras entre amigos</li>
            <li><strong>Programação:</strong> Teste algoritmos de manipulação de strings e verifique resultados esperados</li>
            <li><strong>Processamento de dados:</strong> Inverta a ordem de linhas em logs, listas CSV e arquivos de dados</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Perguntas Frequentes
          </h2>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Emojis são invertidos corretamente?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Emojis simples são invertidos corretamente. Porém, emojis compostos (como emojis de família ou com modificadores de tom de pele) podem se separar em componentes individuais ao serem invertidos, pois são formados por múltiplos codepoints Unicode.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Espaços e quebras de linha são preservados?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Sim. Todos os espaços, tabulações e quebras de linha são tratados como caracteres e preservados no resultado. No modo de inversão de palavras, os espaços entre palavras são mantidos.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">O que é um palíndromo?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Um palíndromo é uma palavra, frase ou número que se lê da mesma forma de trás para frente. Exemplos em português: &quot;arara&quot;, &quot;osso&quot;, &quot;reviver&quot;, &quot;Socorram-me, subi no ônibus em Marrocos&quot;. Use nossa ferramenta para verificar palíndromos instantaneamente.
          </p>
        </div>
      </div>
    </>
  );
}

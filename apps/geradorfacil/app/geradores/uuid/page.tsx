'use client';

import { useState, useCallback, useEffect } from 'react';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { FaqList, type FaqLdItem } from '../../components/FaqList';
import { copyText } from '../../lib/clipboard';

function generateUUIDv4(): string {
  // Preferir a Web Crypto API (aleatoriedade criptográfica); fallback para Math.random.
  const c = typeof globalThis !== 'undefined' ? globalThis.crypto : undefined;
  if (c && typeof c.randomUUID === 'function') return c.randomUUID();
  if (c && typeof c.getRandomValues === 'function') {
    const b = c.getRandomValues(new Uint8Array(16));
    b[6] = (b[6] & 0x0f) | 0x40;
    b[8] = (b[8] & 0x3f) | 0x80;
    const h = Array.from(b, (x) => x.toString(16).padStart(2, '0')).join('');
    return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

// Perguntas do JSON-LD FAQPage — também exibidas na página via <FaqList />.
const FAQ_LD: FaqLdItem[] = [
    {
      '@type': 'Question',
      name: 'O que é UUID e para que serve?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'UUID (Universally Unique Identifier) é um identificador de 128 bits usado para identificar recursos de forma única em sistemas distribuídos. É amplamente utilizado como chave primária em bancos de dados, IDs de sessão e identificadores de recursos em APIs.',
      },
    },
    {
      '@type': 'Question',
      name: 'Qual a chance de dois UUIDs serem iguais?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A probabilidade de colisão é praticamente zero. Para ter 50% de chance de gerar dois UUIDs v4 iguais, seria necessário gerar cerca de 2,71 quintilhões de UUIDs. Na prática, isso significa que você pode usá-los com segurança como identificadores únicos.',
      },
    },
    {
      '@type': 'Question',
      name: 'Qual a diferença entre UUID v1 e UUID v4?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'UUID v1 é baseado no timestamp e no endereço MAC do computador, o que pode expor informações sobre o dispositivo. UUID v4 é totalmente aleatório, sendo a versão mais utilizada por ser mais segura e simples de gerar.',
      },
    },
    {
      '@type': 'Question',
      name: 'Posso usar UUID como chave primária no banco de dados?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sim, UUIDs são excelentes como chaves primárias, especialmente em sistemas distribuídos onde múltiplos servidores precisam gerar IDs sem coordenação. A desvantagem é que ocupam mais espaço que inteiros auto-incrementais e podem ser menos eficientes em índices.',
      },
    },
];

export default function GeradorUUIDPage() {
  // Gerado só no cliente (após a montagem) para evitar divergência de hidratação
  const [uuids, setUuids] = useState<string[]>([]);
  useEffect(() => {
    setUuids([generateUUIDv4()]);
  }, []);
  const [quantity, setQuantity] = useState(1);
  const [uppercase, setUppercase] = useState(false);
  const [noDashes, setNoDashes] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);

  const generate = useCallback(() => {
    const results: string[] = [];
    for (let i = 0; i < quantity; i++) {
      let uuid = generateUUIDv4();
      if (noDashes) uuid = uuid.replace(/-/g, '');
      if (uppercase) uuid = uuid.toUpperCase();
      results.push(uuid);
    }
    setUuids(results);
    setCopiedIndex(null);
    setCopiedAll(false);
  }, [quantity, uppercase, noDashes]);

  const copyToClipboard = useCallback(async (text: string, index: number) => {
    await copyText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 1500);
  }, []);

  const copyAll = useCallback(async () => {
    await copyText(uuids.join('\n'));
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 1500);
  }, [uuids]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Gerador de UUID - GeradorFacil',
            url: 'https://geradorfacil.com/geradores/uuid',
            description: 'Gere UUIDs v4 aleatórios online gratuitamente.',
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
          __html: JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"Como gerar um UUID v4","description":"Passo a passo para usar o Gerador de UUID.","step":[{"@type":"HowToStep","position":1,"name":"Passo 1","text":"Escolha a quantidade de UUIDs"},{"@type":"HowToStep","position":2,"name":"Passo 2","text":"Clique em \"Gerar UUID\""},{"@type":"HowToStep","position":3,"name":"Passo 3","text":"Visualize os identificadores únicos"},{"@type":"HowToStep","position":4,"name":"Passo 4","text":"Copie individualmente ou todos juntos"}]}),
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[
          { name: 'Início', href: '/' },
          { name: 'Geradores', href: '/geradores' },
          { name: "Gerador de UUID", href: '/geradores/uuid' },
        ]} />
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Gerador de UUID
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Gere UUIDs v4 aleatórios para seus projetos de desenvolvimento.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 mt-6">
          <div className="flex flex-wrap gap-6 mb-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={uppercase}
                onChange={(e) => setUppercase(e.target.checked)}
                className="w-4 h-4 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
              />
              <span className="text-sm text-gray-700 dark:text-gray-300">
                Maiúsculas
              </span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={noDashes}
                onChange={(e) => setNoDashes(e.target.checked)}
                className="w-4 h-4 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
              />
              <span className="text-sm text-gray-700 dark:text-gray-300">
                Sem hífens
              </span>
            </label>

            <div className="flex items-center gap-2">
              <label className="text-sm text-gray-700 dark:text-gray-300">
                Quantidade:
              </label>
              <select
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-sm px-3 py-1.5 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              >
                <option value={1}>1</option>
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={25}>25</option>
              </select>
            </div>
          </div>

          <button
            onClick={generate}
            className="w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-semibold rounded-xl hover:from-emerald-700 hover:to-teal-700 shadow-lg hover:shadow-xl transition-all active:scale-95"
          >
            Gerar UUID
          </button>

          {uuids.length > 0 && (
            <div className="mt-6">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                  Resultado{uuids.length > 1 ? 's' : ''}
                </h2>
                {uuids.length > 1 && (
                  <button
                    onClick={copyAll}
                    className="text-sm text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1"
                  >
                    {copiedAll ? (
                      <>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        Copiados!
                      </>
                    ) : (
                      'Copiar todos'
                    )}
                  </button>
                )}
              </div>
              <div className="space-y-2">
                {uuids.map((uuid, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between bg-gray-50 dark:bg-gray-800 rounded-xl px-4 py-3"
                  >
                    <code className="text-lg font-mono text-gray-900 dark:text-white">
                      {uuid}
                    </code>
                    <button
                      onClick={() => copyToClipboard(uuid, index)}
                      className="ml-4 p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                      title="Copiar"
                    >
                      {copiedIndex === index ? (
                        <svg className="w-5 h-5 text-emerald-500 animate-copy" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      ) : (
                        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                        </svg>
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="mt-10 prose prose-gray dark:prose-invert max-w-none">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            O que é UUID?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            UUID (Universally Unique Identifier), também conhecido como GUID (Globally Unique Identifier), é um identificador de 128 bits padronizado pela RFC 4122 usado para identificar informações de forma única em sistemas computacionais. Diferente de IDs sequenciais (como auto-incremento em bancos de dados), UUIDs podem ser gerados independentemente por qualquer sistema sem risco significativo de duplicação, tornando-os ideais para arquiteturas distribuídas.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            UUID v4: A Versão mais Popular
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Nosso gerador cria UUIDs na versão 4 (v4), que é baseada em números aleatórios e é a versão mais utilizada em desenvolvimento de software moderno. Um UUID v4 segue o formato <code className="text-sm">xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx</code>, onde:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li>Cada <code className="text-sm">x</code> é um dígito hexadecimal aleatório (0-9, a-f)</li>
            <li>O <code className="text-sm">4</code> fixo indica que é versão 4</li>
            <li>O <code className="text-sm">y</code> é um dos valores 8, 9, a ou b (indica a variante)</li>
            <li>O resultado é uma string de 36 caracteres (32 hexadecimais + 4 hífens)</li>
          </ul>
          <p className="text-gray-600 dark:text-gray-400">
            A probabilidade de colisão (dois UUIDs v4 serem iguais) é astronomicamente baixa. Para ter 50% de chance de gerar dois UUIDs idênticos, seria necessário gerar aproximadamente 2,71 × 10¹⁸ (2,71 quintilhões) de UUIDs. Na prática, isso torna colisões virtualmente impossíveis.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Versões de UUID
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Existem cinco versões principais de UUID, cada uma com características distintas:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-2">
            <li><strong>UUID v1:</strong> Baseado em timestamp e endereço MAC. Garante unicidade temporal, mas pode expor informações do dispositivo</li>
            <li><strong>UUID v2:</strong> Similar ao v1, mas incorpora identificadores de domínio POSIX. Raramente usado</li>
            <li><strong>UUID v3:</strong> Gerado a partir de um namespace e um nome usando hash MD5. Determinístico — o mesmo input sempre gera o mesmo UUID</li>
            <li><strong>UUID v4:</strong> Totalmente aleatório. A versão mais popular por sua simplicidade e segurança. É a versão que nosso gerador utiliza</li>
            <li><strong>UUID v5:</strong> Similar ao v3, mas usando hash SHA-1 em vez de MD5. Mais seguro que v3</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Quando usar UUID?
          </h2>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-2">
            <li><strong>Chaves primárias em bancos de dados:</strong> Especialmente útil em sistemas distribuídos onde múltiplos servidores precisam gerar IDs sem coordenação central</li>
            <li><strong>APIs REST:</strong> Identificar recursos de forma segura em URLs públicas, sem expor IDs sequenciais que poderiam ser adivinhados</li>
            <li><strong>Sessões e tokens:</strong> Criar identificadores de sessão e tokens de autenticação temporários</li>
            <li><strong>Rastreamento de eventos:</strong> Correlacionar logs e eventos em sistemas de microsserviços</li>
            <li><strong>Upload de arquivos:</strong> Gerar nomes únicos para arquivos evitando conflitos</li>
            <li><strong>Integração entre sistemas:</strong> Quando dois sistemas precisam criar referências cruzadas sem compartilhar uma sequência</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            UUID vs Auto-Incremento: Vantagens e Desvantagens
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            UUIDs oferecem vantagens significativas em arquiteturas distribuídas, mas também têm desvantagens comparados a IDs numéricos sequenciais:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li><strong>Vantagem:</strong> Podem ser gerados em qualquer lugar sem coordenação central</li>
            <li><strong>Vantagem:</strong> Não expõem informações sobre a quantidade de registros</li>
            <li><strong>Vantagem:</strong> Ideais para merge de bancos de dados e sincronização</li>
            <li><strong>Desvantagem:</strong> Ocupam 16 bytes vs 4-8 bytes de um inteiro</li>
            <li><strong>Desvantagem:</strong> Podem ser menos eficientes em índices de banco de dados</li>
            <li><strong>Desvantagem:</strong> Menos legíveis para humanos durante debugging</li>
          </ul>
        </div>
        <FaqList items={FAQ_LD} />
      </div>
    </>
  );
}

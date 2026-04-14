'use client';

import { useState, useMemo } from 'react';
import { Breadcrumbs } from '../../components/Breadcrumbs';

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

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"Como contar caracteres e palavras","description":"Passo a passo para usar o Contador de Caracteres.","step":[{"@type":"HowToStep","position":1,"name":"Passo 1","text":"Cole ou digite o texto no campo"},{"@type":"HowToStep","position":2,"name":"Passo 2","text":"A contagem é feita em tempo real"},{"@type":"HowToStep","position":3,"name":"Passo 3","text":"Veja caracteres, palavras, frases e parágrafos"},{"@type":"HowToStep","position":4,"name":"Passo 4","text":"Confira limites para Twitter e Instagram"}]}),
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[
          { name: 'Início', href: '/' },
          { name: 'Ferramentas', href: '/ferramentas' },
          { name: "Contador de Caracteres", href: '/ferramentas/contador-caracteres' },
        ]} />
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
            Contador de Caracteres e Palavras Online
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Nosso contador de caracteres e palavras online é uma ferramenta essencial para escritores, estudantes, jornalistas, profissionais de marketing digital e qualquer pessoa que trabalhe com texto. A ferramenta analisa seu texto em tempo real, fornecendo estatísticas detalhadas sobre caracteres (com e sem espaços), palavras, frases, parágrafos e tempo estimado de leitura.
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            Diferente de contadores básicos, nossa ferramenta também inclui barras de progresso para os limites de caracteres das principais redes sociais, permitindo que você saiba instantaneamente se seu texto cabe nos limites de cada plataforma.
          </p>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Por que Contar Caracteres é Importante?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            A contagem de caracteres é fundamental em diversas situações profissionais e pessoais:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-2">
            <li><strong>Redes sociais:</strong> Cada plataforma tem limites diferentes — Twitter/X (280 caracteres), Instagram (2.200 na legenda), LinkedIn (3.000 em posts). Respeitar esses limites garante que seu conteúdo seja publicado completo</li>
            <li><strong>SEO e meta descriptions:</strong> A meta description ideal para Google tem entre 150 e 160 caracteres. Títulos de páginas devem ter até 60 caracteres para serem exibidos corretamente nos resultados de busca</li>
            <li><strong>Trabalhos acadêmicos:</strong> Muitos trabalhos universitários e concursos exigem um número mínimo ou máximo de palavras. Nosso contador calcula palavras automaticamente</li>
            <li><strong>Publicidade e copywriting:</strong> Anúncios no Google Ads, Facebook Ads e outras plataformas têm limites rígidos de caracteres para títulos e descrições</li>
            <li><strong>Mensagens SMS:</strong> SMS padrão suporta 160 caracteres. Ultrapassar esse limite pode dividir a mensagem em múltiplas partes</li>
            <li><strong>E-mail marketing:</strong> Linhas de assunto de e-mail devem ter entre 30 e 50 caracteres para melhor taxa de abertura</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Limites de Caracteres por Plataforma
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Cada rede social e plataforma digital possui seus próprios limites de caracteres. Aqui estão os principais:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li><strong>Twitter/X:</strong> 280 caracteres por tweet (contas premium podem ter limite maior)</li>
            <li><strong>Instagram:</strong> 2.200 caracteres na legenda, mas apenas 125 aparecem antes do &quot;mais&quot;</li>
            <li><strong>Facebook:</strong> 63.206 caracteres em posts, mas posts mais curtos têm melhor engajamento</li>
            <li><strong>LinkedIn:</strong> 3.000 caracteres em posts regulares, 120 caracteres no título do perfil</li>
            <li><strong>YouTube:</strong> 100 caracteres no título, 5.000 na descrição</li>
            <li><strong>TikTok:</strong> 2.200 caracteres na legenda</li>
            <li><strong>WhatsApp:</strong> 700 caracteres no status, sem limite prático em mensagens</li>
            <li><strong>Pinterest:</strong> 100 caracteres no título do pin, 500 na descrição</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Tempo de Leitura
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Nosso contador estima automaticamente o tempo de leitura do seu texto, baseado na velocidade média de leitura de um adulto em português: aproximadamente 200 palavras por minuto. Essa métrica é útil para:
          </p>
          <ul className="text-gray-600 dark:text-gray-400 list-disc pl-5 space-y-1">
            <li>Estimar a duração de apresentações e discursos</li>
            <li>Calcular o tempo que leitores passarão em artigos de blog</li>
            <li>Planejar conteúdo para vídeos e podcasts (roteiros)</li>
            <li>Ajustar a extensão de e-mails e newsletters</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-6">
            Perguntas Frequentes
          </h2>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Espaços contam como caracteres?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Depende da plataforma. No Twitter/X e na maioria das redes sociais, sim — espaços contam como caracteres. Por isso, nosso contador mostra tanto a contagem com espaços quanto sem espaços, para que você tenha total controle.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Emojis contam como quantos caracteres?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Emojis podem contar como 1 ou 2 caracteres dependendo da plataforma e do emoji específico. No Twitter, a maioria dos emojis conta como 2 caracteres. Nosso contador mostra a contagem de caracteres JavaScript padrão, que pode variar ligeiramente do comportamento de cada plataforma para emojis complexos.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">Quantas palavras tem uma página A4?</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Uma página A4 com fonte tamanho 12 e espaçamento simples comporta aproximadamente 500 palavras. Com espaçamento duplo (padrão em trabalhos acadêmicos), esse número cai para cerca de 250 palavras. Use nosso contador para acompanhar sua contagem em tempo real.
          </p>
        </div>

      </div>
    </>
  );
}

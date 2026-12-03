import type { Metadata } from 'next';
import { blogPosts, getBlogPost, getRelatedPosts } from '../../data/blog-posts';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const post = getBlogPost(params.slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.description,
    keywords: post.keywords,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.description,
      url: `https://custokm.com.br/blog/${post.slug}`,
      type: 'article',
      locale: 'pt_BR',
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: ['Equipe CustoKm'],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
    },
  };
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr + 'T12:00:00');
  return date.toLocaleDateString('pt-BR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export default function BlogPostPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = getBlogPost(params.slug);
  if (!post) return notFound();
  const related = getRelatedPosts(post.slug, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: post.title,
            description: post.description,
            image: ['https://custokm.com.br/og-image.jpg'],
            datePublished: `${post.date}T12:00:00-03:00`,
            dateModified: `${post.updated ?? post.date}T12:00:00-03:00`,
            author: {
              '@type': 'Organization',
              name: 'Equipe CustoKm',
              url: 'https://custokm.com.br',
            },
            publisher: {
              '@type': 'Organization',
              name: 'CustoKm',
              url: 'https://custokm.com.br',
              logo: {
                '@type': 'ImageObject',
                url: 'https://custokm.com.br/og-image.jpg',
              },
            },
            mainEntityOfPage: {
              '@type': 'WebPage',
              '@id': `https://custokm.com.br/blog/${post.slug}`,
            },
            inLanguage: 'pt-BR',
            keywords: post.keywords.join(', '),
          }),
        }}
      />

      <article className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
        {/* Back link */}
        <a
          href="/blog"
          className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-green-400 transition-colors mb-8"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Voltar ao Blog
        </a>

        {/* Header */}
        <header className="mb-10">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white font-display leading-tight">
            {post.title}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-gray-500">
            <span>Equipe CustoKm</span>
            <span className="w-1 h-1 rounded-full bg-gray-700" />
            <span>
              Publicado em <time dateTime={post.date}>{formatDate(post.date)}</time>
            </span>
            {post.updated && post.updated !== post.date && (
              <>
                <span className="w-1 h-1 rounded-full bg-gray-700" />
                <span className="text-green-400/80">
                  Atualizado em{' '}
                  <time dateTime={post.updated}>{formatDate(post.updated)}</time>
                </span>
              </>
            )}
          </div>
        </header>

        {/* Content */}
        <div
          className="prose prose-invert max-w-none prose-headings:font-display prose-headings:text-white prose-p:text-gray-400 prose-li:text-gray-400 prose-strong:text-gray-200 prose-a:text-green-400 prose-a:no-underline hover:prose-a:underline prose-ul:text-gray-400 prose-ol:text-gray-400 prose-th:text-gray-200 prose-td:text-gray-400 prose-table:text-sm [&_table]:block [&_table]:overflow-x-auto"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {/* Autoria */}
        <aside className="mt-12 flex items-start gap-4 rounded-2xl border border-gray-800 bg-gray-900 p-5 sm:p-6">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-green-500/10 text-green-400 font-bold font-display">
            CK
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Equipe CustoKm</p>
            <p className="mt-1 text-sm text-gray-400 leading-relaxed">
              Conteúdo revisado com dados da ANP, Receita Federal e das
              plataformas. Valores que não são oficiais aparecem como exemplos,
              com as premissas explícitas.{' '}
              <a href="/sobre" className="text-green-400 hover:underline">
                Sobre o CustoKm
              </a>
            </p>
          </div>
        </aside>

        {/* CTA Card */}
        <div className="mt-14 rounded-2xl border border-green-500/30 bg-green-500/5 p-6 sm:p-8">
          <h3 className="text-lg font-bold text-white font-display">
            Calcule seus números reais
          </h3>
          <p className="mt-2 text-sm text-gray-400 leading-relaxed">
            Use nossas calculadoras gratuitas para descobrir o custo real do seu
            veículo e o lucro de cada corrida.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href="/calculadoras/vale-a-pena-corrida"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-green-500 text-gray-950 font-bold text-sm hover:bg-green-400 transition-colors shadow-lg shadow-green-500/20"
            >
              Simular Corrida
            </a>
            <a
              href="/calculadoras/custo-km"
              className="inline-flex items-center px-5 py-2.5 rounded-xl bg-gray-800 text-gray-300 font-medium text-sm border border-gray-700 hover:border-green-500/50 hover:text-green-400 transition-colors"
            >
              Calcular Custo por Km
            </a>
          </div>
        </div>

        {/* Leia também */}
        {related.length > 0 && (
          <section className="mt-14" aria-labelledby="leia-tambem">
            <h2
              id="leia-tambem"
              className="text-xl font-bold text-white font-display"
            >
              Leia também
            </h2>
            <ul className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {related.map((r) => (
                <li key={r.slug}>
                  <a
                    href={`/blog/${r.slug}`}
                    className="group flex h-full flex-col rounded-2xl border border-gray-800 bg-gray-900 p-5 hover:border-green-500/30 transition-colors"
                  >
                    <span className="text-sm font-semibold text-white group-hover:text-green-400 transition-colors leading-snug">
                      {r.title}
                    </span>
                    <span className="mt-2 text-xs text-gray-500 line-clamp-3">
                      {r.description}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>
    </>
  );
}

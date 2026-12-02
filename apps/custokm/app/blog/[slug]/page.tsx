import type { Metadata } from 'next';
import { blogPosts, getBlogPost } from '../../data/blog-posts';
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
          <div className="mt-4 flex items-center gap-3 text-sm text-gray-500">
            <span>Equipe CustoKm</span>
            <span className="w-1 h-1 rounded-full bg-gray-700" />
            <time dateTime={post.date}>{formatDate(post.date)}</time>
          </div>
        </header>

        {/* Content */}
        <div
          className="prose prose-invert max-w-none prose-headings:font-display prose-headings:text-white prose-p:text-gray-400 prose-li:text-gray-400 prose-strong:text-gray-200 prose-a:text-green-400 prose-a:no-underline hover:prose-a:underline prose-ul:text-gray-400 prose-ol:text-gray-400"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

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
      </article>
    </>
  );
}

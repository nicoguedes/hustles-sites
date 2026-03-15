import { blogPosts } from '../data/blog-posts';

function formatDate(dateStr: string): string {
  const date = new Date(dateStr + 'T12:00:00');
  return date.toLocaleDateString('pt-BR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export default function BlogIndexPage() {
  const sortedPosts = [...blogPosts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Blog',
            name: 'Blog CustoKm',
            description:
              'Dicas, tutoriais e análises para motoristas de Uber e 99.',
            url: 'https://custokm.com.br/blog',
            inLanguage: 'pt-BR',
            publisher: {
              '@type': 'Organization',
              name: 'CustoKm',
              url: 'https://custokm.com.br',
            },
          }),
        }}
      />

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-green-950/40 via-gray-950 to-gray-950" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white font-display animate-fade-in-up">
            Blog <span className="text-green-400">CustoKm</span>
          </h1>
          <p className="mt-3 text-lg text-gray-400 max-w-2xl animate-fade-in-up delay-100">
            Dicas, tutoriais e análises para motoristas de Uber e 99. Tudo que
            você precisa saber para ganhar mais e gastar menos.
          </p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-20 -mt-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {sortedPosts.map((post, i) => (
            <a
              key={post.slug}
              href={`/blog/${post.slug}`}
              className={`group flex flex-col p-6 rounded-2xl border border-gray-800 bg-gray-900 hover:border-green-500/30 hover:shadow-xl hover:shadow-green-500/10 transition-all duration-300 hover:scale-[1.02] animate-fade-in-scale ${
                i < 2 ? 'delay-100' : i < 4 ? 'delay-200' : 'delay-300'
              }`}
            >
              <time
                dateTime={post.date}
                className="text-xs text-gray-600 font-medium"
              >
                {formatDate(post.date)}
              </time>
              <h2 className="mt-2 text-lg font-bold text-white group-hover:text-green-400 transition-colors font-display leading-snug">
                {post.title}
              </h2>
              <p className="mt-2 text-sm text-gray-500 leading-relaxed line-clamp-3">
                {post.description}
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-green-400 opacity-0 group-hover:opacity-100 transition-opacity">
                Ler artigo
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
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </span>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}

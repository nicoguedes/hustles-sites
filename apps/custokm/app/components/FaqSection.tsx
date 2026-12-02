export interface FaqItem {
  q: string;
  a: string;
}

/**
 * FAQ visível + FAQPage JSON-LD a partir da mesma lista (o Google exige que o
 * conteúdo marcado em schema esteja visível na página).
 */
export function FaqSection({ items, title = 'Perguntas frequentes' }: { items: FaqItem[]; title?: string }) {
  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: items.map((i) => ({
              '@type': 'Question',
              name: i.q,
              acceptedAnswer: { '@type': 'Answer', text: i.a },
            })),
          }),
        }}
      />
      <h2 className="text-2xl font-bold font-display text-white mb-6">{title}</h2>
      <div className="space-y-3">
        {items.map((i) => (
          <details key={i.q} className="group rounded-xl border border-gray-800 bg-gray-900/60 px-5 py-4">
            <summary className="cursor-pointer list-none font-semibold text-gray-100 flex justify-between gap-4">
              <h3 className="text-base">{i.q}</h3>
              <span className="text-green-400 transition-transform group-open:rotate-45" aria-hidden="true">+</span>
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-gray-400">{i.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

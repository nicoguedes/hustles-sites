import { type SEOContent } from '../i18n/dictionaries';

export function SEOContentSection({ content }: { content: SEOContent }) {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-12">
      <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800/50 sm:p-8">
        <h2 className="mb-4 text-2xl font-bold text-gray-900 dark:text-white">
          {content.heading}
        </h2>

        <div className="space-y-4 text-gray-600 dark:text-gray-300 leading-relaxed">
          {content.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        {/* Use Cases */}
        <div className="mt-8">
          <h3 className="mb-3 text-lg font-semibold text-gray-900 dark:text-white">
            {content.useCasesTitle}
          </h3>
          <ul className="space-y-2 text-gray-600 dark:text-gray-300">
            {content.useCases.map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary-500"></span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tips */}
        <div className="mt-8">
          <h3 className="mb-3 text-lg font-semibold text-gray-900 dark:text-white">
            {content.tipsTitle}
          </h3>
          <ul className="space-y-2 text-gray-600 dark:text-gray-300">
            {content.tips.map((tip, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="mt-0.5 text-primary-600 dark:text-primary-400">&#10003;</span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* FAQ */}
        <div className="mt-8">
          <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
            {content.faqTitle}
          </h3>
          <div className="space-y-4">
            {content.faqs.map((faq, i) => (
              <details key={i} className="group rounded-lg border border-gray-200 dark:border-gray-700">
                <summary className="flex cursor-pointer items-center justify-between px-4 py-3 font-medium text-gray-900 dark:text-white">
                  <span>{faq.q}</span>
                  <svg className="h-5 w-5 flex-shrink-0 text-gray-400 transition-transform group-open:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <p className="border-t border-gray-200 px-4 py-3 text-gray-600 dark:border-gray-700 dark:text-gray-300">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

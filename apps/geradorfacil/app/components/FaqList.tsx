import React from 'react';

export interface FaqLdItem {
  '@type': 'Question';
  name: string;
  acceptedAnswer: { '@type': 'Answer'; text: string };
}

/**
 * Exibe na página as perguntas do JSON-LD FAQPage. As diretrizes do Google exigem que o
 * conteúdo marcado como FAQPage esteja visível para o usuário; antes, essas perguntas
 * existiam apenas no JSON-LD.
 */
export function FaqList({ items, title = 'Mais dúvidas frequentes' }: { items: FaqLdItem[]; title?: string }) {
  if (!items.length) return null;
  return (
    <section className="prose prose-gray dark:prose-invert max-w-none mt-10">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white">{title}</h2>
      {items.map((f) => (
        <div key={f.name}>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-4">{f.name}</h3>
          <p className="text-gray-600 dark:text-gray-400">{f.acceptedAnswer.text}</p>
        </div>
      ))}
    </section>
  );
}

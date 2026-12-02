import React from 'react';
import { Breadcrumbs } from './Breadcrumbs';

export interface GuideFAQ {
  question: string;
  answer: string;
}

export interface GuideRelated {
  title: string;
  href: string;
}

export interface GuideArticleProps {
  title: string;
  slug: string;
  datePublished: string;
  /** Data da última revisão (aaaa-mm-dd). Padrão: datePublished. */
  dateModified?: string;
  description: string;
  children: React.ReactNode;
  faqs: GuideFAQ[];
  related: GuideRelated[];
}

export function GuideArticle({
  title,
  slug,
  datePublished,
  dateModified,
  description,
  children,
  faqs,
  related,
}: GuideArticleProps) {
  const baseUrl = 'https://geradorfacil.com';
  const url = `${baseUrl}/guia/${slug}`;
  const modified = dateModified || datePublished;

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    datePublished,
    dateModified: modified,
    author: {
      '@type': 'Organization',
      name: 'Equipe GeradorFacil',
    },
    publisher: {
      '@type': 'Organization',
      name: 'GeradorFacil',
      logo: {
        '@type': 'ImageObject',
        url: `${baseUrl}/favicon.svg`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[
          { name: 'Início', href: '/' },
          { name: 'Guia', href: '/guia' },
          { name: title, href: `/guia/${slug}` },
        ]} />

        <header className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white leading-tight">
            {title}
          </h1>
          <p className="mt-3 text-base text-gray-500 dark:text-gray-400">
            Por Equipe GeradorFacil — atualizado em{' '}
            {/* Meio-dia UTC + fuso fixo: a data não muda conforme o fuso do build ou do visitante
                (evita divergência de hidratação e "12 de abril" no lugar de "13 de abril"). */}
            {new Date(`${modified}T12:00:00Z`).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric', timeZone: 'America/Sao_Paulo' })}
          </p>
        </header>

        <div className="prose prose-gray dark:prose-invert max-w-none">
          {children}

          <h2>Perguntas frequentes</h2>
          {faqs.map((f) => (
            <div key={f.question}>
              <h3>{f.question}</h3>
              <p>{f.answer}</p>
            </div>
          ))}
        </div>

        <aside className="mt-12 p-6 bg-emerald-50 dark:bg-emerald-900/20 rounded-2xl border border-emerald-200 dark:border-emerald-800">
          <h2 className="text-lg font-bold text-emerald-900 dark:text-emerald-200 mb-3">
            Leia também
          </h2>
          <ul className="space-y-2">
            {related.map((r) => (
              <li key={r.href}>
                <a
                  href={r.href}
                  className="text-emerald-700 dark:text-emerald-300 hover:underline font-medium"
                >
                  {r.title}
                </a>
              </li>
            ))}
          </ul>
        </aside>
      </article>
    </>
  );
}

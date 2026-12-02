'use client';

import { useState, useCallback } from 'react';
import { PDFDocument } from 'pdf-lib';
import FileDropZone from '../FileDropZone';
import ProgressBar from '../ProgressBar';
import DownloadButton from '../DownloadButton';
import { formatFileSize } from '../../utils/format';
import { isPdfFile, loadPdf } from '../../utils/files';
import { tools as toolDefs, type Locale } from '../../i18n/config';
import type { OrganizeToolTranslations, ToolEditorialContent } from '../../i18n/dictionaries';

interface Props {
  locale: Locale;
  t: OrganizeToolTranslations;
  editorial: ToolEditorialContent;
}

export default function OrganizePages({ locale, t, editorial }: Props) {
  const [file, setFile] = useState<File | null>(null);
  const [pageOrder, setPageOrder] = useState<number[]>([]);
  const [totalPages, setTotalPages] = useState(0);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<Uint8Array | null>(null);
  const [error, setError] = useState('');

  const handleFiles = useCallback(async (newFiles: File[]) => {
    const pdf = newFiles.find(isPdfFile);
    if (!pdf) {
      setError(t.errorInvalid);
      return;
    }
    setError('');
    setResult(null);
    setFile(pdf);

    try {
      const arrayBuffer = await pdf.arrayBuffer();
      const doc = await loadPdf(arrayBuffer);
      const count = doc.getPageCount();
      setTotalPages(count);
      setPageOrder(Array.from({ length: count }, (_, i) => i));
    } catch {
      setError(t.errorFailed);
      setFile(null);
    }
  }, [t.errorInvalid, t.errorFailed]);

  function moveUp(index: number) {
    if (index === 0) return;
    setPageOrder((prev) => {
      const arr = [...prev];
      [arr[index - 1], arr[index]] = [arr[index], arr[index - 1]];
      return arr;
    });
    setResult(null);
  }

  function moveDown(index: number) {
    setPageOrder((prev) => {
      if (index >= prev.length - 1) return prev;
      const arr = [...prev];
      [arr[index], arr[index + 1]] = [arr[index + 1], arr[index]];
      return arr;
    });
    setResult(null);
  }

  async function organize() {
    if (!file) return;

    setProcessing(true);
    setProgress(5);
    setError('');

    try {
      const arrayBuffer = await file.arrayBuffer();
      const srcDoc = await loadPdf(arrayBuffer);
      setProgress(30);

      const newDoc = await PDFDocument.create();
      const copiedPages = await newDoc.copyPages(srcDoc, pageOrder);
      for (const page of copiedPages) {
        newDoc.addPage(page);
      }
      setProgress(80);

      const pdfBytes = await newDoc.save();
      setProgress(100);
      setResult(pdfBytes);
    } catch (err) {
      console.error(err);
      setError(t.errorFailed);
    } finally {
      setProcessing(false);
    }
  }

  function reset() {
    setFile(null);
    setPageOrder([]);
    setTotalPages(0);
    setResult(null);
    setProgress(0);
    setError('');
  }

  const toolSlug = toolDefs.find((td) => td.id === 'organize-pdf')!.slugs[locale];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: t.title,
            description: t.description,
            url: `https://slimpdf.org/${locale}/${toolSlug}`,
            applicationCategory: 'UtilityApplication',
            operatingSystem: 'Any',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
          }),
        }}
      />
      <div className="max-w-3xl mx-auto text-center mb-10">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white">
          {t.title}
        </h1>
        <p className="mt-3 text-lg text-gray-600 dark:text-gray-400">{t.description}</p>
      </div>

      <div className="max-w-3xl mx-auto space-y-6">
        {!file ? (
          <FileDropZone
            locale={locale}
            accept=".pdf,application/pdf"
            onFiles={handleFiles}
            label={t.dropLabel}
            sublabel={t.dropSublabel}
            icon="pdf"
          />
        ) : (
          <div className="card space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-gray-900 dark:text-white">
                {file.name}{' '}
                <span className="text-sm font-normal text-gray-500">
                  ({formatFileSize(file.size)} &middot; {t.pageCount.replace('{count}', String(totalPages))})
                </span>
              </h2>
              <button onClick={reset} className="text-sm text-red-500 hover:text-red-600 transition-colors">
                {t.changeFile}
              </button>
            </div>

            {totalPages > 0 && (
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">{t.dragToReorder}</p>
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {pageOrder.map((originalIndex, currentIndex) => (
                    <div
                      key={`page-${originalIndex}`}
                      className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg border border-gray-200 dark:border-gray-700"
                    >
                      <div className="flex flex-col gap-1">
                        <button
                          onClick={() => moveUp(currentIndex)}
                          disabled={currentIndex === 0}
                          className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                          aria-label="Move up"
                        >
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" />
                          </svg>
                        </button>
                        <button
                          onClick={() => moveDown(currentIndex)}
                          disabled={currentIndex === pageOrder.length - 1}
                          className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                          aria-label="Move down"
                        >
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                          </svg>
                        </button>
                      </div>
                      <div className="w-10 h-10 rounded-lg bg-brand-100 dark:bg-brand-900/30 flex items-center justify-center text-brand-600 dark:text-brand-400 font-bold text-sm">
                        {originalIndex + 1}
                      </div>
                      <span className="text-sm text-gray-700 dark:text-gray-300">
                        {t.page} {originalIndex + 1}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {processing && <ProgressBar progress={progress} label={t.organizing} />}

            {error && (
              <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl text-red-700 dark:text-red-400 text-sm">
                {error}
              </div>
            )}

            {result && (
              <div className="p-6 bg-green-50 dark:bg-green-900/10 border border-green-200 dark:border-green-800 rounded-xl">
                <div className="flex items-center gap-2 text-green-700 dark:text-green-400 mb-2">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                  </svg>
                  <span className="font-semibold">{t.organizeComplete}</span>
                </div>
              </div>
            )}

            <div className="flex flex-wrap gap-3">
              {!result && !processing && (
                <button onClick={organize} className="btn-primary">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12" />
                  </svg>
                  {t.applyOrder}
                </button>
              )}
              {result && (
                <DownloadButton
                  data={result}
                  filename={`organized-${file.name}`}
                  size={result.length}
                  label={t.downloadBtn}
                />
              )}
            </div>
          </div>
        )}
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: editorial.faq.map((item) => ({
              '@type': 'Question',
              name: item.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: item.answer,
              },
            })),
          }),
        }}
      />

      <div className="mt-16 max-w-3xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white mb-8">
          {editorial.heading}
        </h2>
        <div className="space-y-8">
          {editorial.sections.map((section, i) => (
            <div key={i}>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{section.heading}</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{section.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white mb-6">FAQ</h2>
          <div className="space-y-6">
            {editorial.faq.map((item, i) => (
              <div key={i} className="border-b border-gray-200 dark:border-gray-700 pb-6 last:border-0">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{item.question}</h3>
                <p className="text-gray-600 dark:text-gray-400">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

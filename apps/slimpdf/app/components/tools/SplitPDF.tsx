'use client';

import { useState, useCallback } from 'react';
import { PDFDocument } from 'pdf-lib';
import FileDropZone from '../FileDropZone';
import ProgressBar from '../ProgressBar';
import DownloadButton from '../DownloadButton';
import { formatFileSize } from '../../utils/format';
import { tools as toolDefs, type Locale } from '../../i18n/config';
import type { ToolEditorialContent } from '../../i18n/dictionaries';

export interface SplitToolTranslations {
  title: string;
  description: string;
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string[];
  dropLabel: string;
  dropSublabel: string;
  changeFile: string;
  pageRange: string;
  pageRangeHelp: string;
  split: string;
  splitting: string;
  errorInvalid: string;
  errorFailed: string;
  errorRange: string;
  splitComplete: string;
  downloadBtn: string;
  pageCount: string;
  extracting: string;
}

interface Props {
  locale: Locale;
  t: SplitToolTranslations;
  editorial: ToolEditorialContent;
}

function parsePageRanges(input: string, maxPages: number): number[] | null {
  const pages = new Set<number>();
  const parts = input.split(',').map((s) => s.trim()).filter(Boolean);

  for (const part of parts) {
    const rangeMatch = part.match(/^(\d+)\s*-\s*(\d+)$/);
    if (rangeMatch) {
      const start = parseInt(rangeMatch[1], 10);
      const end = parseInt(rangeMatch[2], 10);
      if (start < 1 || end > maxPages || start > end) return null;
      for (let i = start; i <= end; i++) pages.add(i);
    } else {
      const num = parseInt(part, 10);
      if (isNaN(num) || num < 1 || num > maxPages) return null;
      pages.add(num);
    }
  }

  if (pages.size === 0) return null;
  return Array.from(pages).sort((a, b) => a - b);
}

export default function SplitPDF({ locale, t, editorial }: Props) {
  const [file, setFile] = useState<File | null>(null);
  const [totalPages, setTotalPages] = useState(0);
  const [rangeInput, setRangeInput] = useState('');
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<Uint8Array | null>(null);
  const [error, setError] = useState('');

  const handleFiles = useCallback(async (newFiles: File[]) => {
    const pdfFile = newFiles.find((f) => f.type === 'application/pdf');
    if (!pdfFile) {
      setError(t.errorInvalid);
      return;
    }
    setError('');
    setResult(null);
    setFile(pdfFile);

    try {
      const arrayBuffer = await pdfFile.arrayBuffer();
      const doc = await PDFDocument.load(arrayBuffer, { ignoreEncryption: true });
      setTotalPages(doc.getPageCount());
    } catch {
      setError(t.errorFailed);
      setFile(null);
    }
  }, [t.errorInvalid, t.errorFailed]);

  function reset() {
    setFile(null);
    setTotalPages(0);
    setRangeInput('');
    setResult(null);
    setProgress(0);
    setError('');
  }

  async function split() {
    if (!file || !rangeInput.trim()) return;

    const pages = parsePageRanges(rangeInput, totalPages);
    if (!pages) {
      setError(t.errorRange);
      return;
    }

    setProcessing(true);
    setProgress(5);
    setError('');

    try {
      const arrayBuffer = await file.arrayBuffer();
      const srcDoc = await PDFDocument.load(arrayBuffer, { ignoreEncryption: true });
      setProgress(20);

      const newDoc = await PDFDocument.create();
      const indices = pages.map((p) => p - 1); // Convert to 0-based
      const copiedPages = await newDoc.copyPages(srcDoc, indices);

      for (let i = 0; i < copiedPages.length; i++) {
        newDoc.addPage(copiedPages[i]);
        setProgress(20 + ((i + 1) / copiedPages.length) * 60);
      }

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

  const toolSlug = toolDefs.find((td) => td.id === 'split-pdf')!.slugs[locale];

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
            accept=".pdf,application/pdf"
            onFiles={handleFiles}
            label={t.dropLabel}
            sublabel={t.dropSublabel}
            icon="pdf"
          />
        ) : (
          <div className="card space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-semibold text-gray-900 dark:text-white">{file.name}</h2>
                <p className="text-sm text-gray-500">
                  {formatFileSize(file.size)} &middot; {t.pageCount.replace('{count}', String(totalPages))}
                </p>
              </div>
              <button onClick={reset} className="text-sm text-red-500 hover:text-red-600 transition-colors">
                {t.changeFile}
              </button>
            </div>

            <div>
              <label htmlFor="page-range" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                {t.pageRange}
              </label>
              <input
                id="page-range"
                type="text"
                value={rangeInput}
                onChange={(e) => { setRangeInput(e.target.value); setResult(null); setError(''); }}
                placeholder="1-3, 5, 7-10"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-colors"
              />
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{t.pageRangeHelp}</p>
            </div>

            {processing && <ProgressBar progress={progress} label={t.extracting} />}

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
                  <span className="font-semibold">{t.splitComplete}</span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {formatFileSize(result.length)}
                </p>
              </div>
            )}

            <div className="flex flex-wrap gap-3">
              {!result && !processing && (
                <button onClick={split} disabled={!rangeInput.trim()} className="btn-primary">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
                  </svg>
                  {t.split}
                </button>
              )}
              {result && (
                <DownloadButton
                  data={result}
                  filename="split.pdf"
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

'use client';

import { useState, useCallback } from 'react';
import FileDropZone from '../FileDropZone';
import ProgressBar from '../ProgressBar';
import { formatFileSize } from '../../utils/format';
import { isPdfFile, downloadBlob, downloadMany } from '../../utils/files';
import { tools as toolDefs, type Locale } from '../../i18n/config';
import type { ToolEditorialContent } from '../../i18n/dictionaries';

export interface PDFToImagesTranslations {
  title: string;
  description: string;
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string[];
  dropLabel: string;
  dropSublabel: string;
  changeFile: string;
  format: string;
  quality: string;
  scale: string;
  converting: string;
  errorInvalid: string;
  errorFailed: string;
  convertComplete: string;
  downloadAll: string;
  downloadBtn: string;
  pageCount: string;
  page: string;
}

interface PageImage {
  pageNum: number;
  blob: Blob;
  url: string;
  width: number;
  height: number;
}

interface Props {
  locale: Locale;
  t: PDFToImagesTranslations;
  editorial: ToolEditorialContent;
}

export default function PDFToImages({ locale, t, editorial }: Props) {
  const [file, setFile] = useState<File | null>(null);
  const [totalPages, setTotalPages] = useState(0);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [images, setImages] = useState<PageImage[]>([]);
  const [error, setError] = useState('');
  const [format, setFormat] = useState<'png' | 'jpg'>('png');
  const [jpgQuality, setJpgQuality] = useState(0.9);
  const [scale, setScale] = useState(1.5);

  const handleFiles = useCallback(
    (files: File[]) => {
      const pdf = files.find(isPdfFile);
      if (!pdf) {
        setError(t.errorInvalid);
        return;
      }
      setFile(pdf);
      setImages([]);
      setError('');
    },
    [t.errorInvalid]
  );

  async function convert() {
    if (!file) return;

    setProcessing(true);
    setProgress(5);
    setError('');
    // Release previous results before re-converting (e.g. after changing format/scale).
    for (const img of images) URL.revokeObjectURL(img.url);
    setImages([]);

    let pdfDoc: import('pdfjs-dist').PDFDocumentProxy | null = null;
    try {
      const pdfjsLib = await import('pdfjs-dist');
      // Self-hosted worker (copied from pdfjs-dist into /public), so the tool
      // doesn't depend on a third-party CDN that ad/content blockers can block.
      pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.js';

      const arrayBuffer = await file.arrayBuffer();
      pdfDoc = await pdfjsLib.getDocument({ data: arrayBuffer, isEvalSupported: false }).promise;
      const numPages = pdfDoc.numPages;
      setTotalPages(numPages);

      const results: PageImage[] = [];

      for (let i = 1; i <= numPages; i++) {
        const page = await pdfDoc.getPage(i);
        const viewport = page.getViewport({ scale });

        const canvas = document.createElement('canvas');
        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);
        const ctx = canvas.getContext('2d')!;

        await page.render({ canvasContext: ctx, viewport }).promise;

        const mimeType = format === 'jpg' ? 'image/jpeg' : 'image/png';
        const quality = format === 'jpg' ? jpgQuality : undefined;

        const blob = await new Promise<Blob>((resolve, reject) => {
          canvas.toBlob(
            (b) => {
              if (b) resolve(b);
              else reject(new Error('Failed to create blob'));
            },
            mimeType,
            quality
          );
        });

        // Free page resources and canvas memory as we go (large PDFs otherwise exhaust memory).
        page.cleanup();
        canvas.width = 0;
        canvas.height = 0;

        const url = URL.createObjectURL(blob);
        results.push({
          pageNum: i,
          blob,
          url,
          width: viewport.width,
          height: viewport.height,
        });

        setProgress(5 + (i / numPages) * 90);
      }

      setImages(results);
      setProgress(100);
    } catch (err) {
      console.error(err);
      setError(t.errorFailed);
    } finally {
      // Terminates the worker-side document and frees its memory.
      pdfDoc?.destroy();
      setProcessing(false);
    }
  }

  // Extension from the encoded blob, not the currently selected format (which may have changed).
  function imageName(img: PageImage) {
    return `page-${img.pageNum}.${img.blob.type === 'image/jpeg' ? 'jpg' : 'png'}`;
  }

  function downloadImage(img: PageImage) {
    downloadBlob(img.blob, imageName(img));
  }

  function downloadAllImages() {
    downloadMany(images.map((img) => ({ blob: img.blob, filename: imageName(img) })));
  }

  function reset() {
    // Revoke object URLs
    for (const img of images) {
      URL.revokeObjectURL(img.url);
    }
    setFile(null);
    setTotalPages(0);
    setImages([]);
    setProgress(0);
    setError('');
  }

  const toolSlug = toolDefs.find((td) => td.id === 'pdf-to-images')?.slugs[locale] ?? 'pdf-to-images';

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
        ) : images.length === 0 ? (
          <div className="card space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-semibold text-gray-900 dark:text-white">{file.name}</h2>
                <p className="text-sm text-gray-500">{formatFileSize(file.size)}</p>
              </div>
              <button onClick={reset} className="text-sm text-brand-500 hover:text-brand-600 transition-colors">
                {t.changeFile}
              </button>
            </div>

            {/* Options */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  {t.format}
                </label>
                <select
                  value={format}
                  onChange={(e) => setFormat(e.target.value as 'png' | 'jpg')}
                  className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white px-3 py-2 text-sm"
                >
                  <option value="png">PNG</option>
                  <option value="jpg">JPG</option>
                </select>
              </div>

              {format === 'jpg' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {t.quality}: {Math.round(jpgQuality * 100)}%
                  </label>
                  <input
                    type="range"
                    min="0.5"
                    max="1"
                    step="0.05"
                    value={jpgQuality}
                    onChange={(e) => setJpgQuality(Number(e.target.value))}
                    className="w-full mt-2"
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  {t.scale}
                </label>
                <select
                  value={scale}
                  onChange={(e) => setScale(Number(e.target.value))}
                  className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white px-3 py-2 text-sm"
                >
                  <option value={1}>1x</option>
                  <option value={1.5}>1.5x</option>
                  <option value={2}>2x</option>
                </select>
              </div>
            </div>

            {processing && <ProgressBar progress={progress} label={t.converting} />}

            {error && (
              <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl text-red-700 dark:text-red-400 text-sm">
                {error}
              </div>
            )}

            {!processing && (
              <button onClick={convert} className="btn-primary">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z" />
                </svg>
                {t.convertComplete ? t.page : t.converting}
              </button>
            )}
          </div>
        ) : (
          <div className="card space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-green-700 dark:text-green-400">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                </svg>
                <span className="font-semibold">
                  {t.convertComplete} &middot; {images.length} {images.length !== 1 ? t.pageCount.replace('{count}', String(images.length)) : t.page}
                </span>
              </div>
              <button onClick={reset} className="text-sm text-brand-500 hover:text-brand-600 transition-colors">
                {t.changeFile}
              </button>
            </div>

            {images.length > 1 && (
              <button onClick={downloadAllImages} className="btn-primary w-full">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                </svg>
                {t.downloadAll} ({images.length})
              </button>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {images.map((img) => (
                <div key={img.pageNum} className="border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden">
                  <div className="bg-gray-100 dark:bg-gray-800 p-2">
                    <img
                      src={img.url}
                      alt={`${t.page} ${img.pageNum}`}
                      className="w-full h-auto rounded"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-3 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {t.page} {img.pageNum}
                      </p>
                      <p className="text-xs text-gray-500">
                        {img.width} x {img.height} &middot; {formatFileSize(img.blob.size)}
                      </p>
                    </div>
                    <button
                      onClick={() => downloadImage(img)}
                      className="text-sm text-brand-500 hover:text-brand-600 font-medium transition-colors"
                    >
                      {t.downloadBtn}
                    </button>
                  </div>
                </div>
              ))}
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

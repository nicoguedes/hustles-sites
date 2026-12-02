'use client';

import { useState, useCallback } from 'react';
import FileDropZone from '../FileDropZone';
import ProgressBar from '../ProgressBar';
import DownloadButton from '../DownloadButton';
import { formatFileSize } from '../../utils/format';
import { isPdfFile, loadPdf, normalizeRotation } from '../../utils/files';
import { tools as toolDefs, type Locale } from '../../i18n/config';
import type { CropToolTranslations, ToolEditorialContent } from '../../i18n/dictionaries';

type Unit = 'mm' | 'percent';

interface PageInfo {
  width: number;
  height: number;
}

interface Props {
  locale: Locale;
  t: CropToolTranslations;
  editorial: ToolEditorialContent;
}

const MM_TO_PT = 72 / 25.4; // 1 mm = 2.835 points

export default function CropPDF({ locale, t, editorial }: Props) {
  const [file, setFile] = useState<File | null>(null);
  const [pageCount, setPageCount] = useState(0);
  const [pageInfo, setPageInfo] = useState<PageInfo | null>(null);
  const [top, setTop] = useState(0);
  const [bottom, setBottom] = useState(0);
  const [left, setLeft] = useState(0);
  const [right, setRight] = useState(0);
  const [unit, setUnit] = useState<Unit>('mm');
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
      setPageCount(count);
      if (count > 0) {
        const firstPage = doc.getPage(0);
        const { width, height } = firstPage.getSize();
        setPageInfo({ width, height });
      }
    } catch {
      setError(t.errorFailed);
      setFile(null);
    }
  }, [t.errorInvalid, t.errorFailed]);

  function toPoints(value: number, dimension: number): number {
    if (unit === 'mm') {
      return value * MM_TO_PT;
    }
    return (value / 100) * dimension;
  }

  async function crop() {
    if (!file) return;

    setProcessing(true);
    setProgress(5);
    setError('');

    try {
      const arrayBuffer = await file.arrayBuffer();
      const doc = await loadPdf(arrayBuffer);
      setProgress(20);

      const pages = doc.getPages();

      for (let i = 0; i < pages.length; i++) {
        const page = pages[i];
        // The MediaBox origin is not always (0,0); offset the crop box by it.
        const { x: originX, y: originY, width, height } = page.getMediaBox();

        // Margins are entered as seen on screen. For pages with /Rotate, map the
        // visual edges back to the unrotated page coordinate system.
        const rotation = normalizeRotation(page.getRotation().angle);
        let edges = { top, right, bottom, left };
        if (rotation === 90) edges = { top: right, right: bottom, bottom: left, left: top };
        else if (rotation === 180) edges = { top: bottom, right: left, bottom: top, left: right };
        else if (rotation === 270) edges = { top: left, right: top, bottom: right, left: bottom };

        const cropTop = toPoints(edges.top, height);
        const cropBottom = toPoints(edges.bottom, height);
        const cropLeft = toPoints(edges.left, width);
        const cropRight = toPoints(edges.right, width);

        const newX = originX + cropLeft;
        const newY = originY + cropBottom;
        const newWidth = width - cropLeft - cropRight;
        const newHeight = height - cropTop - cropBottom;

        if (newWidth > 0 && newHeight > 0) {
          page.setCropBox(newX, newY, newWidth, newHeight);
        }

        setProgress(20 + ((i + 1) / pages.length) * 70);
      }

      const pdfBytes = await doc.save();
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
    setPageCount(0);
    setPageInfo(null);
    setTop(0);
    setBottom(0);
    setLeft(0);
    setRight(0);
    setResult(null);
    setProgress(0);
    setError('');
  }

  const toolSlug = toolDefs.find((td) => td.id === 'crop-pdf')!.slugs[locale];

  const marginInputs = [
    { label: t.topMargin, value: top, setter: setTop },
    { label: t.bottomMargin, value: bottom, setter: setBottom },
    { label: t.leftMargin, value: left, setter: setLeft },
    { label: t.rightMargin, value: right, setter: setRight },
  ];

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
                  ({formatFileSize(file.size)} &middot; {t.pageCount.replace('{count}', String(pageCount))}
                  {pageInfo && ` &middot; ${Math.round(pageInfo.width / MM_TO_PT)}x${Math.round(pageInfo.height / MM_TO_PT)}mm`})
                </span>
              </h2>
              <button onClick={reset} className="text-sm text-red-500 hover:text-red-600 transition-colors">
                {t.changeFile}
              </button>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">{t.unit}:</label>
                <div className="flex rounded-xl overflow-hidden border border-gray-300 dark:border-gray-600">
                  <button
                    onClick={() => { setUnit('mm'); setResult(null); }}
                    className={`px-4 py-2 text-sm font-medium transition-colors ${
                      unit === 'mm'
                        ? 'bg-brand-500 text-white'
                        : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                    }`}
                  >
                    {t.mm}
                  </button>
                  <button
                    onClick={() => { setUnit('percent'); setResult(null); }}
                    className={`px-4 py-2 text-sm font-medium transition-colors ${
                      unit === 'percent'
                        ? 'bg-brand-500 text-white'
                        : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                    }`}
                  >
                    {t.percent}
                  </button>
                </div>
              </div>

              <p className="text-sm text-gray-500 dark:text-gray-400">{t.allPages}</p>

              <div className="grid grid-cols-2 gap-4">
                {marginInputs.map(({ label, value, setter }) => (
                  <div key={label}>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      {label}
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        min="0"
                        max={unit === 'percent' ? 45 : 200}
                        step={unit === 'percent' ? 1 : 0.5}
                        value={value}
                        onChange={(e) => { setter(Number(e.target.value)); setResult(null); }}
                        className="w-full px-4 py-2.5 pr-12 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-colors"
                      />
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-gray-400">
                        {unit === 'mm' ? 'mm' : '%'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {processing && <ProgressBar progress={progress} label={t.cropping} />}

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
                  <span className="font-semibold">{t.cropComplete}</span>
                </div>
              </div>
            )}

            <div className="flex flex-wrap gap-3">
              {!result && !processing && (
                <button
                  onClick={crop}
                  disabled={top === 0 && bottom === 0 && left === 0 && right === 0}
                  className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7.848 8.25l1.536.887M7.848 8.25a3 3 0 11-5.196-3 3 3 0 015.196 3zm1.536.887a2.165 2.165 0 011.083 1.839c.005.351.054.695.14 1.024M9.384 9.137l2.077 1.199M7.848 15.75l1.536-.887m-1.536.887a3 3 0 11-5.196 3 3 3 0 015.196-3zm1.536-.887a2.165 2.165 0 001.083-1.838c.005-.352.054-.695.14-1.025m-1.223 2.863l2.077-1.199m0-3.328a4.323 4.323 0 012.068-1.379l5.325-1.628a4.5 4.5 0 012.48-.044l.803.215-7.794 4.5m-2.882-1.664A4.331 4.331 0 0010.607 12m3.736 0l7.794 4.5-.802.215a4.5 4.5 0 01-2.48-.043l-5.326-1.629a4.324 4.324 0 01-2.068-1.379M14.343 12l-2.882 1.664" />
                  </svg>
                  {t.cropBtn}
                </button>
              )}
              {result && (
                <DownloadButton
                  data={result}
                  filename={`cropped-${file.name}`}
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

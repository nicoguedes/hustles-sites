'use client';

import { useState, useCallback } from 'react';
import { StandardFonts, rgb, degrees } from 'pdf-lib';
import FileDropZone from '../FileDropZone';
import ProgressBar from '../ProgressBar';
import DownloadButton from '../DownloadButton';
import { formatFileSize } from '../../utils/format';
import { isPdfFile, loadPdf } from '../../utils/files';
import { tools as toolDefs, type Locale } from '../../i18n/config';
import type { WatermarkToolTranslations, ToolEditorialContent } from '../../i18n/dictionaries';

type Position = 'center' | 'diagonal' | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';

interface Props {
  locale: Locale;
  t: WatermarkToolTranslations;
  editorial: ToolEditorialContent;
}

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) return { r: 0.5, g: 0.5, b: 0.5 };
  return {
    r: parseInt(result[1], 16) / 255,
    g: parseInt(result[2], 16) / 255,
    b: parseInt(result[3], 16) / 255,
  };
}

export default function WatermarkPDF({ locale, t, editorial }: Props) {
  const [file, setFile] = useState<File | null>(null);
  const [text, setText] = useState('');
  const [fontSize, setFontSize] = useState(36);
  const [opacity, setOpacity] = useState(0.3);
  const [position, setPosition] = useState<Position>('diagonal');
  const [color, setColor] = useState('#888888');
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<Uint8Array | null>(null);
  const [error, setError] = useState('');

  const handleFiles = useCallback((newFiles: File[]) => {
    const pdf = newFiles.find(isPdfFile);
    if (!pdf) {
      setError(t.errorInvalid);
      return;
    }
    setError('');
    setResult(null);
    setFile(pdf);
  }, [t.errorInvalid]);

  async function applyWatermark() {
    if (!file) return;
    if (!text.trim()) {
      setError(t.errorNoText);
      return;
    }

    setProcessing(true);
    setProgress(5);
    setError('');

    try {
      const arrayBuffer = await file.arrayBuffer();
      const doc = await loadPdf(arrayBuffer);
      const font = await doc.embedFont(StandardFonts.Helvetica);
      setProgress(20);

      const pages = doc.getPages();
      const { r, g, b: blue } = hexToRgb(color);

      for (let i = 0; i < pages.length; i++) {
        const page = pages[i];
        const { width, height } = page.getSize();
        const textWidth = font.widthOfTextAtSize(text, fontSize);
        const textHeight = fontSize;

        let x: number;
        let y: number;
        let rotate = degrees(0);

        switch (position) {
          case 'center':
            x = (width - textWidth) / 2;
            y = (height - textHeight) / 2;
            break;
          case 'diagonal':
            x = width / 2;
            y = height / 2;
            rotate = degrees(45);
            // Adjust for rotation center
            x = (width - textWidth * Math.cos(Math.PI / 4)) / 2;
            y = (height - textWidth * Math.sin(Math.PI / 4)) / 2;
            break;
          case 'top-left':
            x = 40;
            y = height - 40 - textHeight;
            break;
          case 'top-right':
            x = width - textWidth - 40;
            y = height - 40 - textHeight;
            break;
          case 'bottom-left':
            x = 40;
            y = 40;
            break;
          case 'bottom-right':
            x = width - textWidth - 40;
            y = 40;
            break;
        }

        page.drawText(text, {
          x,
          y,
          size: fontSize,
          font,
          color: rgb(r, g, blue),
          opacity,
          rotate,
        });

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
    setText('');
    setResult(null);
    setProgress(0);
    setError('');
  }

  const toolSlug = toolDefs.find((td) => td.id === 'watermark-pdf')!.slugs[locale];

  const positionOptions: { value: Position; label: string }[] = [
    { value: 'center', label: t.center },
    { value: 'diagonal', label: t.diagonal },
    { value: 'top-left', label: t.topLeft },
    { value: 'top-right', label: t.topRight },
    { value: 'bottom-left', label: t.bottomLeft },
    { value: 'bottom-right', label: t.bottomRight },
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
                <span className="text-sm font-normal text-gray-500">({formatFileSize(file.size)})</span>
              </h2>
              <button onClick={reset} className="text-sm text-red-500 hover:text-red-600 transition-colors">
                {t.changeFile}
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  {t.watermarkText}
                </label>
                <input
                  type="text"
                  value={text}
                  onChange={(e) => { setText(e.target.value); setResult(null); }}
                  placeholder={t.watermarkPlaceholder}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-colors"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {t.fontSize}
                  </label>
                  <input
                    type="range"
                    min="12"
                    max="72"
                    value={fontSize}
                    onChange={(e) => { setFontSize(Number(e.target.value)); setResult(null); }}
                    className="w-full accent-brand-500"
                  />
                  <span className="text-xs text-gray-500 dark:text-gray-400">{fontSize}pt</span>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {t.opacity}
                  </label>
                  <input
                    type="range"
                    min="0.05"
                    max="0.5"
                    step="0.05"
                    value={opacity}
                    onChange={(e) => { setOpacity(Number(e.target.value)); setResult(null); }}
                    className="w-full accent-brand-500"
                  />
                  <span className="text-xs text-gray-500 dark:text-gray-400">{Math.round(opacity * 100)}%</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {t.position}
                  </label>
                  <select
                    value={position}
                    onChange={(e) => { setPosition(e.target.value as Position); setResult(null); }}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-colors"
                  >
                    {positionOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {t.color}
                  </label>
                  <div className="flex items-center gap-3">
                    <input
                      type="color"
                      value={color}
                      onChange={(e) => { setColor(e.target.value); setResult(null); }}
                      className="w-10 h-10 rounded-lg border border-gray-300 dark:border-gray-600 cursor-pointer"
                    />
                    <span className="text-sm text-gray-500 dark:text-gray-400 font-mono">{color}</span>
                  </div>
                </div>
              </div>
            </div>

            {processing && <ProgressBar progress={progress} label={t.applying} />}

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
                  <span className="font-semibold">{t.watermarkComplete}</span>
                </div>
              </div>
            )}

            <div className="flex flex-wrap gap-3">
              {!result && !processing && (
                <button onClick={applyWatermark} disabled={!text.trim()} className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42" />
                  </svg>
                  {t.watermarkText}
                </button>
              )}
              {result && (
                <DownloadButton
                  data={result}
                  filename={`watermarked-${file.name}`}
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

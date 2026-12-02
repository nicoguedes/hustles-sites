'use client';

import { useState, useCallback } from 'react';
import FileDropZone from '../FileDropZone';
import ProgressBar from '../ProgressBar';
import { formatFileSize, generateId, percentReduction } from '../../utils/format';
import { isImageFile, loadImageFromFile, canvasToBlob, extForBlob, downloadBlob, downloadMany } from '../../utils/files';
import { tools as toolDefs, type Locale } from '../../i18n/config';
import type { CompressImageTranslations, ToolEditorialContent } from '../../i18n/dictionaries';

interface ImageItem {
  id: string;
  file: File;
  preview: string;
  compressed: Blob | null;
  compressedSize: number;
}

interface Props {
  locale: Locale;
  t: CompressImageTranslations;
  editorial: ToolEditorialContent;
}

export default function CompressImage({ locale, t, editorial }: Props) {
  const [images, setImages] = useState<ImageItem[]>([]);
  const [quality, setQuality] = useState(75);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');

  const handleFiles = useCallback((files: File[]) => {
    const imageFiles = files.filter(isImageFile);
    if (imageFiles.length === 0) {
      setError(t.errorInvalid);
      return;
    }
    setError('');
    const newItems: ImageItem[] = imageFiles.map((f) => ({
      id: generateId(),
      file: f,
      preview: URL.createObjectURL(f),
      compressed: null,
      compressedSize: 0,
    }));
    setImages((prev) => [...prev, ...newItems]);
  }, [t.errorInvalid]);

  function removeImage(id: string) {
    setImages((prev) => {
      const item = prev.find((i) => i.id === id);
      if (item) URL.revokeObjectURL(item.preview);
      return prev.filter((i) => i.id !== id);
    });
  }

  async function compressAll() {
    if (images.length === 0) return;
    setProcessing(true);
    setProgress(0);
    setError('');

    try {
      const done = new Map<string, Blob>();

      for (let i = 0; i < images.length; i++) {
        const item = images[i];
        const compressed = await compressImage(item.file, quality / 100);
        done.set(item.id, compressed);
        setProgress(((i + 1) / images.length) * 100);
      }

      // Merge into the latest state so images added/removed meanwhile are kept/dropped.
      setImages((prev) =>
        prev.map((item) => {
          const compressed = done.get(item.id);
          return compressed ? { ...item, compressed, compressedSize: compressed.size } : item;
        })
      );
    } catch (err) {
      console.error(err);
      setError(t.errorFailed);
    } finally {
      setProcessing(false);
    }
  }

  async function compressImage(file: File, q: number): Promise<Blob> {
    const img = await loadImageFromFile(file);
    const canvas = document.createElement('canvas');
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas not supported');

    const mimeType = file.type === 'image/png' && q > 0.9 ? 'image/png' : 'image/jpeg';
    if (mimeType === 'image/jpeg') {
      // JPEG has no alpha channel: transparent pixels would turn black.
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    ctx.drawImage(img, 0, 0);
    return canvasToBlob(canvas, mimeType, q);
  }

  function downloadName(item: ImageItem, blob: Blob) {
    return `compressed-${item.file.name.replace(/\.[^.]+$/, '')}.${extForBlob(blob, 'jpg')}`;
  }

  function downloadOne(item: ImageItem) {
    if (!item.compressed) return;
    downloadBlob(item.compressed, downloadName(item, item.compressed));
  }

  function downloadAll() {
    downloadMany(
      images
        .filter((item) => item.compressed)
        .map((item) => ({ blob: item.compressed!, filename: downloadName(item, item.compressed!) }))
    );
  }

  const allDone = images.length > 0 && images.every((i) => i.compressed);
  const toolSlug = toolDefs.find((td) => td.id === 'compress-image')!.slugs[locale];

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
        <FileDropZone
            locale={locale}
          accept="image/jpeg,image/png,image/webp"
          multiple
          onFiles={handleFiles}
          label={t.dropLabel}
          sublabel={t.dropSublabel}
          icon="image"
        />

        {images.length > 0 && (
          <div className="card space-y-6">
            {/* Quality Slider */}
            <div>
              <label className="flex items-center justify-between text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                <span>{t.quality}</span>
                <span className="text-brand-600 font-bold">{quality}%</span>
              </label>
              <input
                type="range"
                min={1}
                max={100}
                value={quality}
                onChange={(e) => setQuality(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full appearance-none cursor-pointer accent-brand-500"
              />
              <div className="flex justify-between text-xs text-gray-400 mt-1">
                <span>{t.smallerFile}</span>
                <span>{t.betterQuality}</span>
              </div>
            </div>

            {/* Image List */}
            <div className="space-y-3">
              {images.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-4 p-3 bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-gray-100 dark:border-gray-700"
                >
                  <img
                    src={item.preview}
                    alt={item.file.name}
                    className="w-14 h-14 rounded-lg object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300 truncate">
                      {item.file.name}
                    </p>
                    <div className="flex items-center gap-2 text-xs text-gray-500 mt-0.5">
                      <span>{formatFileSize(item.file.size)}</span>
                      {item.compressed && (
                        <>
                          <span className="text-gray-300 dark:text-gray-600">-&gt;</span>
                          <span className="text-green-600 font-medium">{formatFileSize(item.compressedSize)}</span>
                          <span className="text-brand-500 font-medium">
                            (-{percentReduction(item.file.size, item.compressedSize)}%)
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                  {item.compressed && (
                    <button onClick={() => downloadOne(item)} className="btn-secondary text-xs px-3 py-1.5">
                      {t.downloadBtn}
                    </button>
                  )}
                  <button
                    onClick={() => removeImage(item.id)}
                    className="p-1.5 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>

            {processing && <ProgressBar progress={progress} label={t.compressing} />}

            {error && (
              <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl text-red-700 dark:text-red-400 text-sm">
                {error}
              </div>
            )}

            <div className="flex flex-wrap gap-3">
              {!allDone && !processing && (
                <button onClick={compressAll} className="btn-primary">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 9V4.5M9 9H4.5M9 9L3.75 3.75M9 15v4.5M9 15H4.5M9 15l-5.25 5.25M15 9h4.5M15 9V4.5M15 9l5.25-5.25M15 15h4.5M15 15v4.5m0-4.5l5.25 5.25" />
                  </svg>
                  {t.compressBtn
                    .replace('{count}', String(images.length))
                    .replace(t.image, images.length !== 1 ? t.images : t.image)}
                </button>
              )}
              {allDone && (
                <button onClick={downloadAll} className="btn-primary text-lg px-8 py-4">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                  </svg>
                  {t.downloadAll}
                </button>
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

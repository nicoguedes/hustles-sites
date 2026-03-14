'use client';

import { useState, useCallback } from 'react';
import FileDropZone from '../FileDropZone';
import ProgressBar from '../ProgressBar';
import { formatFileSize, generateId } from '../../utils/format';
import type { Locale } from '../../i18n/config';
import type { ConvertImageTranslations } from '../../i18n/dictionaries';

type TargetFormat = 'image/jpeg' | 'image/png' | 'image/webp' | 'image/bmp';

const formatLabels: Record<TargetFormat, string> = {
  'image/jpeg': 'JPEG',
  'image/png': 'PNG',
  'image/webp': 'WebP',
  'image/bmp': 'BMP',
};

const formatExts: Record<TargetFormat, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/bmp': 'bmp',
};

interface ImageItem {
  id: string;
  file: File;
  preview: string;
  converted: Blob | null;
}

interface Props {
  locale: Locale;
  t: ConvertImageTranslations;
}

export default function ConvertImage({ locale, t }: Props) {
  const [images, setImages] = useState<ImageItem[]>([]);
  const [targetFormat, setTargetFormat] = useState<TargetFormat>('image/jpeg');
  const [quality, setQuality] = useState(90);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');

  const handleFiles = useCallback((files: File[]) => {
    const imageFiles = files.filter((f) => f.type.startsWith('image/'));
    if (imageFiles.length === 0) {
      setError(t.errorInvalid);
      return;
    }
    setError('');
    const newItems: ImageItem[] = imageFiles.map((f) => ({
      id: generateId(),
      file: f,
      preview: URL.createObjectURL(f),
      converted: null,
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

  async function convertAll() {
    if (images.length === 0) return;
    setProcessing(true);
    setProgress(0);
    setError('');

    try {
      const updated: ImageItem[] = [];

      for (let i = 0; i < images.length; i++) {
        const item = images[i];
        const blob = await convertImage(item.file);
        updated.push({ ...item, converted: blob });
        setProgress(((i + 1) / images.length) * 100);
      }

      setImages(updated);
    } catch (err) {
      console.error(err);
      setError(t.errorFailed);
    } finally {
      setProcessing(false);
    }
  }

  async function convertImage(file: File): Promise<Blob> {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        const ctx = canvas.getContext('2d');
        if (!ctx) return reject(new Error('Canvas not supported'));

        if (targetFormat === 'image/jpeg' || targetFormat === 'image/bmp') {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }

        ctx.drawImage(img, 0, 0);

        const isLossy = targetFormat === 'image/jpeg' || targetFormat === 'image/webp';
        canvas.toBlob(
          (blob) => (blob ? resolve(blob) : reject(new Error('Conversion failed'))),
          targetFormat,
          isLossy ? quality / 100 : undefined
        );
      };
      img.onerror = reject;
      img.src = URL.createObjectURL(file);
    });
  }

  function downloadOne(item: ImageItem) {
    if (!item.converted) return;
    const url = URL.createObjectURL(item.converted);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${item.file.name.replace(/\.[^.]+$/, '')}.${formatExts[targetFormat]}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function downloadAll() {
    images.forEach((item) => {
      if (item.converted) downloadOne(item);
    });
  }

  function reset() {
    images.forEach((i) => URL.revokeObjectURL(i.preview));
    setImages([]);
    setProgress(0);
    setError('');
  }

  const allDone = images.length > 0 && images.every((i) => i.converted);
  const isLossy = targetFormat === 'image/jpeg' || targetFormat === 'image/webp';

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
            url: `https://slimpdf.org/${locale}`,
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
          accept="image/*"
          multiple
          onFiles={handleFiles}
          label={t.dropLabel}
          sublabel={t.dropSublabel}
          icon="image"
        />

        {images.length > 0 && (
          <div className="card space-y-6">
            {/* Format Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                {t.convertTo}
              </label>
              <div className="grid grid-cols-4 gap-3">
                {(Object.keys(formatLabels) as TargetFormat[]).map((fmt) => (
                  <button
                    key={fmt}
                    onClick={() => {
                      setTargetFormat(fmt);
                      setImages((prev) => prev.map((i) => ({ ...i, converted: null })));
                    }}
                    className={`p-3 rounded-xl border-2 text-center text-sm font-semibold transition-all ${
                      targetFormat === fmt
                        ? 'border-brand-500 bg-brand-50 dark:bg-brand-950/20 text-brand-700 dark:text-brand-400'
                        : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-gray-300'
                    }`}
                  >
                    {formatLabels[fmt]}
                  </button>
                ))}
              </div>
            </div>

            {/* Quality for lossy formats */}
            {isLossy && (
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
                  onChange={(e) => {
                    setQuality(Number(e.target.value));
                    setImages((prev) => prev.map((i) => ({ ...i, converted: null })));
                  }}
                  className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full appearance-none cursor-pointer accent-brand-500"
                />
              </div>
            )}

            {/* Image List */}
            <div className="space-y-3">
              {images.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-4 p-3 bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-gray-100 dark:border-gray-700"
                >
                  <img src={item.preview} alt={item.file.name} className="w-14 h-14 rounded-lg object-cover flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300 truncate">
                      {item.file.name}
                    </p>
                    <div className="flex items-center gap-2 text-xs text-gray-500 mt-0.5">
                      <span>{formatFileSize(item.file.size)}</span>
                      {item.converted && (
                        <>
                          <span className="text-gray-300 dark:text-gray-600">-&gt;</span>
                          <span className="font-medium text-green-600">
                            .{formatExts[targetFormat]} ({formatFileSize(item.converted.size)})
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                  {item.converted && (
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

            {processing && <ProgressBar progress={progress} label={t.converting} />}

            {error && (
              <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl text-red-700 dark:text-red-400 text-sm">
                {error}
              </div>
            )}

            <div className="flex flex-wrap gap-3">
              {!allDone && !processing && (
                <button onClick={convertAll} className="btn-primary">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
                  </svg>
                  {t.convertBtn.replace('{count}', String(images.length))} {images.length !== 1 ? t.images.toLowerCase() !== t.image.toLowerCase() ? '' : 's' : ''} to {formatLabels[targetFormat]}
                </button>
              )}
              {allDone && (
                <>
                  <button onClick={downloadAll} className="btn-primary text-lg px-8 py-4">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                    </svg>
                    {t.downloadAll}
                  </button>
                  <button onClick={reset} className="btn-secondary">
                    {t.startOver}
                  </button>
                </>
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
            mainEntity: [
              {
                '@type': 'Question',
                name: 'What image formats can I convert between?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'SlimPDF supports conversion between JPEG, PNG, WebP, and BMP formats. Simply select your target format and the tool handles the rest. All processing happens in your browser.',
                },
              },
              {
                '@type': 'Question',
                name: 'Will converting my image reduce quality?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'For lossy formats like JPEG and WebP, you can control the quality with a slider. PNG and BMP are lossless, so no quality is lost during conversion. Choose the format and quality level that best suits your needs.',
                },
              },
              {
                '@type': 'Question',
                name: 'Are my images uploaded to a server?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'No. All image conversion is performed entirely in your browser using the Canvas API. Your files never leave your device, ensuring complete privacy and security. The tool works offline once loaded.',
                },
              },
              {
                '@type': 'Question',
                name: 'Can I convert multiple images at once?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Yes. Add as many images as you like and convert them all to your chosen format in one batch. Download individually or all at once. SlimPDF is completely free with no sign-up required.',
                },
              },
            ],
          }),
        }}
      />

      <div className="mt-10 max-w-3xl mx-auto prose prose-gray dark:prose-invert max-w-none">
        <h2>Convert Images Online for Free</h2>
        <p>
          Need to change an image from one format to another? SlimPDF&apos;s free image converter supports JPEG, PNG,
          WebP, and BMP. Whether you need to convert a PNG to JPEG for smaller file sizes, a JPEG to WebP for modern
          web optimization, or any other combination, it takes just a few clicks.
        </p>
        <p>
          For lossy formats like JPEG and WebP, a quality slider lets you fine-tune the balance between visual fidelity
          and file size. Lossless formats like PNG and BMP preserve every pixel. Batch conversion lets you process
          multiple images at once, saving you time.
        </p>
        <p>
          Everything runs locally in your browser — your images are never sent to any external server. This guarantees
          your photos and graphics remain private. No account creation, no watermarks, no file limits, and it even
          works offline after the initial page load.
        </p>
      </div>
    </div>
  );
}

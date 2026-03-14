'use client';

import { useState, useCallback, useRef } from 'react';
import FileDropZone from '../FileDropZone';
import DownloadButton from '../DownloadButton';
import { formatFileSize } from '../../utils/format';
import type { Locale } from '../../i18n/config';
import type { ResizeImageTranslations } from '../../i18n/dictionaries';

type OutputFormat = 'image/jpeg' | 'image/png' | 'image/webp';

interface Props {
  locale: Locale;
  t: ResizeImageTranslations;
}

export default function ResizeImage({ locale, t }: Props) {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState('');
  const [naturalW, setNaturalW] = useState(0);
  const [naturalH, setNaturalH] = useState(0);
  const [width, setWidth] = useState(0);
  const [height, setHeight] = useState(0);
  const [lockAspect, setLockAspect] = useState(true);
  const [format, setFormat] = useState<OutputFormat>('image/jpeg');
  const [quality, setQuality] = useState(90);
  const [result, setResult] = useState<Blob | null>(null);
  const [resizedPreview, setResizedPreview] = useState('');
  const [error, setError] = useState('');
  const imgRef = useRef<HTMLImageElement | null>(null);

  const handleFiles = useCallback((files: File[]) => {
    const f = files[0];
    if (!f || !f.type.startsWith('image/')) {
      setError(t.errorInvalid);
      return;
    }
    setFile(f);
    setResult(null);
    setResizedPreview('');
    setError('');
    const url = URL.createObjectURL(f);
    setPreview(url);

    const img = new Image();
    img.onload = () => {
      setNaturalW(img.naturalWidth);
      setNaturalH(img.naturalHeight);
      setWidth(img.naturalWidth);
      setHeight(img.naturalHeight);
      imgRef.current = img;
    };
    img.src = url;
  }, [t.errorInvalid]);

  function handleWidthChange(w: number) {
    setWidth(w);
    if (lockAspect && naturalW > 0) {
      setHeight(Math.round((w / naturalW) * naturalH));
    }
    setResult(null);
    setResizedPreview('');
  }

  function handleHeightChange(h: number) {
    setHeight(h);
    if (lockAspect && naturalH > 0) {
      setWidth(Math.round((h / naturalH) * naturalW));
    }
    setResult(null);
    setResizedPreview('');
  }

  function applyPreset(w: number, h: number) {
    setWidth(w);
    setHeight(h);
    setLockAspect(false);
    setResult(null);
    setResizedPreview('');
  }

  async function resize() {
    if (!imgRef.current || width <= 0 || height <= 0) return;
    setError('');

    try {
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Canvas not supported');
      ctx.drawImage(imgRef.current, 0, 0, width, height);

      const blob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob(
          (b) => (b ? resolve(b) : reject(new Error('Failed'))),
          format,
          quality / 100
        );
      });

      setResult(blob);
      setResizedPreview(URL.createObjectURL(blob));
    } catch {
      setError(t.errorFailed);
    }
  }

  function reset() {
    if (preview) URL.revokeObjectURL(preview);
    if (resizedPreview) URL.revokeObjectURL(resizedPreview);
    setFile(null);
    setPreview('');
    setResult(null);
    setResizedPreview('');
    setWidth(0);
    setHeight(0);
    setError('');
  }

  const formatExt: Record<OutputFormat, string> = {
    'image/jpeg': 'jpg',
    'image/png': 'png',
    'image/webp': 'webp',
  };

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
        {!file ? (
          <FileDropZone
            accept="image/*"
            onFiles={handleFiles}
            label={t.dropLabel}
            sublabel={t.dropSublabel}
            icon="image"
          />
        ) : (
          <div className="card space-y-6">
            {/* Original Info */}
            <div className="flex items-center gap-4">
              <img src={preview} alt="Original" className="w-16 h-16 rounded-xl object-cover" />
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-900 dark:text-white truncate">{file.name}</p>
                <p className="text-sm text-gray-500">
                  {formatFileSize(file.size)} &middot; {naturalW} x {naturalH}px
                </p>
              </div>
              <button onClick={reset} className="btn-secondary text-sm">{t.changeFile}</button>
            </div>

            {/* Presets */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {t.socialPresets}
              </label>
              <div className="flex flex-wrap gap-2">
                {t.presets.map((p) => (
                  <button
                    key={p.label}
                    onClick={() => applyPreset(p.w, p.h)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                      width === p.w && height === p.h
                        ? 'border-brand-500 bg-brand-50 dark:bg-brand-950/20 text-brand-700 dark:text-brand-400'
                        : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-gray-300'
                    }`}
                  >
                    {p.label}
                    <span className="text-gray-400 ml-1">{p.w}x{p.h}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Dimensions */}
            <div className="grid grid-cols-[1fr_auto_1fr] gap-3 items-end">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t.widthPx}</label>
                <input
                  type="number"
                  min={1}
                  value={width}
                  onChange={(e) => handleWidthChange(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none"
                />
              </div>
              <button
                onClick={() => setLockAspect(!lockAspect)}
                className={`p-2 rounded-lg mb-0.5 transition-colors ${
                  lockAspect ? 'text-brand-500 bg-brand-50 dark:bg-brand-950/20' : 'text-gray-400'
                }`}
                title={lockAspect ? 'Aspect ratio locked' : 'Aspect ratio unlocked'}
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  {lockAspect ? (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 10.5V6.75a4.5 4.5 0 119 0v3.75M3.75 21.75h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H3.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                  )}
                </svg>
              </button>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t.heightPx}</label>
                <input
                  type="number"
                  min={1}
                  value={height}
                  onChange={(e) => handleHeightChange(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none"
                />
              </div>
            </div>

            {/* Output Format */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t.format}</label>
                <select
                  value={format}
                  onChange={(e) => { setFormat(e.target.value as OutputFormat); setResult(null); }}
                  className="w-full px-3 py-2 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 outline-none"
                >
                  <option value="image/jpeg">JPEG</option>
                  <option value="image/png">PNG</option>
                  <option value="image/webp">WebP</option>
                </select>
              </div>
              {format !== 'image/png' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {t.quality}: {quality}%
                  </label>
                  <input
                    type="range"
                    min={1}
                    max={100}
                    value={quality}
                    onChange={(e) => { setQuality(Number(e.target.value)); setResult(null); }}
                    className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full appearance-none cursor-pointer accent-brand-500 mt-2"
                  />
                </div>
              )}
            </div>

            {/* Preview */}
            {resizedPreview && (
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{t.preview}</label>
                <div className="border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjEwIiBoZWlnaHQ9IjEwIiBmaWxsPSIjZjBmMGYwIi8+PHJlY3QgeD0iMTAiIHk9IjEwIiB3aWR0aD0iMTAiIGhlaWdodD0iMTAiIGZpbGw9IiNmMGYwZjAiLz48L3N2Zz4=')]">
                  <img src={resizedPreview} alt="Resized preview" className="max-w-full max-h-80 mx-auto" />
                </div>
                <p className="text-xs text-gray-500 mt-2 text-center">
                  {width} x {height}px &middot; {result ? formatFileSize(result.size) : ''}
                </p>
              </div>
            )}

            {error && (
              <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl text-red-700 dark:text-red-400 text-sm">
                {error}
              </div>
            )}

            <div className="flex flex-wrap gap-3">
              {!result && (
                <button onClick={resize} className="btn-primary">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15" />
                  </svg>
                  {t.resizeBtn}
                </button>
              )}
              {result && file && (
                <DownloadButton
                  data={result}
                  filename={`resized-${file.name.replace(/\.[^.]+$/, '')}.${formatExt[format]}`}
                  size={result.size}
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
            mainEntity: [
              {
                '@type': 'Question',
                name: 'How do I resize an image online?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Upload your image to SlimPDF, enter your desired width and height in pixels (or use a social media preset), choose your output format, and click Resize. The resized image is generated instantly in your browser and ready to download.',
                },
              },
              {
                '@type': 'Question',
                name: 'Can I maintain the aspect ratio while resizing?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Yes. The aspect ratio lock is enabled by default. When you change the width, the height adjusts automatically to keep the proportions. You can unlock it to set custom dimensions freely.',
                },
              },
              {
                '@type': 'Question',
                name: 'Is my image uploaded to a server?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'No. SlimPDF resizes images entirely in your browser using the Canvas API. Your files never leave your device, ensuring 100% privacy. The tool even works offline once loaded.',
                },
              },
              {
                '@type': 'Question',
                name: 'What output formats are supported?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'You can export your resized image as JPEG, PNG, or WebP. For JPEG and WebP, you can also adjust the output quality. The tool is completely free with no sign-up required.',
                },
              },
            ],
          }),
        }}
      />

      <div className="mt-10 max-w-3xl mx-auto prose prose-gray dark:prose-invert max-w-none">
        <h2>Resize Images Online for Free</h2>
        <p>
          Whether you need to resize a photo for social media, create a thumbnail, or prepare images for a website,
          SlimPDF makes it simple. Enter exact pixel dimensions or use built-in presets for popular social media
          platforms. The aspect ratio lock ensures your images stay proportional, or unlock it for custom crops.
        </p>
        <p>
          Choose your output format — JPEG, PNG, or WebP — and adjust the quality slider for lossy formats to control
          the file size. A live preview shows you exactly how the resized image will look before you download it.
        </p>
        <p>
          All processing happens locally in your browser, so your images are never uploaded to any server. This means
          complete privacy for your photos and documents. No account needed, no watermarks, no file limits — just a
          fast, free image resizer that works offline once the page has loaded.
        </p>
      </div>
    </div>
  );
}

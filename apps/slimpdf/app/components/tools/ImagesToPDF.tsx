'use client';

import { useState, useCallback } from 'react';
import { PDFDocument } from 'pdf-lib';
import FileDropZone from '../FileDropZone';
import ProgressBar from '../ProgressBar';
import DownloadButton from '../DownloadButton';
import { formatFileSize, generateId } from '../../utils/format';
import { isImageFile, loadImageFromFile, canvasToBlob } from '../../utils/files';
import { tools as toolDefs, type Locale } from '../../i18n/config';
import type { ToolEditorialContent } from '../../i18n/dictionaries';

export interface ImagesToPDFTranslations {
  title: string;
  description: string;
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string[];
  dropLabel: string;
  dropSublabel: string;
  pageSize: string;
  a4: string;
  letter: string;
  fitToImage: string;
  orientation: string;
  portrait: string;
  landscape: string;
  auto: string;
  margin: string;
  noMargin: string;
  smallMargin: string;
  mediumMargin: string;
  creating: string;
  errorInvalid: string;
  errorFailed: string;
  createComplete: string;
  downloadBtn: string;
  imageCount: string;
  clearAll: string;
}

interface ImageItem {
  file: File;
  id: string;
  preview: string;
}

interface Props {
  locale: Locale;
  t: ImagesToPDFTranslations;
  editorial: ToolEditorialContent;
}

type PageSize = 'a4' | 'letter' | 'fit';
type Orientation = 'portrait' | 'landscape' | 'auto';
type Margin = 'none' | 'small' | 'medium';

const PAGE_SIZES = {
  a4: { width: 595.28, height: 841.89 },
  letter: { width: 612, height: 792 },
};

const MARGINS: Record<Margin, number> = {
  none: 0,
  small: 20,
  medium: 40,
};

/** Re-encode any browser-decodable image via canvas (applies EXIF orientation). */
async function rasterize(file: File, type: 'image/png' | 'image/jpeg'): Promise<Uint8Array> {
  const img = await loadImageFromFile(file);
  const canvas = document.createElement('canvas');
  canvas.width = img.naturalWidth;
  canvas.height = img.naturalHeight;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas not supported');
  if (type === 'image/jpeg') {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
  ctx.drawImage(img, 0, 0);
  const blob = await canvasToBlob(canvas, type, 0.92);
  return new Uint8Array(await blob.arrayBuffer());
}

/** Detect by content, not MIME/extension (misnamed files would make embedJpg/embedPng throw). */
function sniff(bytes: Uint8Array): 'jpeg' | 'png' | 'other' {
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return 'jpeg';
  if (bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) return 'png';
  return 'other';
}

/** Read the EXIF Orientation tag of a JPEG (1 = normal). */
function jpegOrientation(bytes: Uint8Array): number {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let offset = 2;
  while (offset + 4 < view.byteLength) {
    const marker = view.getUint16(offset);
    const size = view.getUint16(offset + 2);
    if (marker === 0xffe1 && view.getUint32(offset + 4) === 0x45786966) {
      const tiff = offset + 10;
      const little = view.getUint16(tiff) === 0x4949;
      const ifd = tiff + view.getUint32(tiff + 4, little);
      const entries = view.getUint16(ifd, little);
      for (let i = 0; i < entries; i++) {
        const entry = ifd + 2 + i * 12;
        if (entry + 10 > view.byteLength) return 1;
        if (view.getUint16(entry, little) === 0x0112) return view.getUint16(entry + 8, little);
      }
      return 1;
    }
    if ((marker & 0xff00) !== 0xff00 || marker === 0xffda) break;
    offset += 2 + size;
  }
  return 1;
}

async function prepareImage(file: File): Promise<{ bytes: Uint8Array; kind: 'jpeg' | 'png' }> {
  const raw = new Uint8Array(await file.arrayBuffer());
  const kind = sniff(raw);
  // Phone photos store rotation in EXIF; pdf-lib embeds raw pixels, so the
  // page would come out sideways. Let the browser apply the orientation.
  if (kind === 'jpeg' && jpegOrientation(raw) > 1) {
    return { bytes: await rasterize(file, 'image/jpeg'), kind: 'jpeg' };
  }
  if (kind === 'jpeg' || kind === 'png') return { bytes: raw, kind };
  // WebP, GIF, BMP, etc.
  return { bytes: await rasterize(file, 'image/png'), kind: 'png' };
}

export default function ImagesToPDF({ locale, t, editorial }: Props) {
  const [images, setImages] = useState<ImageItem[]>([]);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<Uint8Array | null>(null);
  const [error, setError] = useState('');
  const [pageSize, setPageSize] = useState<PageSize>('a4');
  const [orientation, setOrientation] = useState<Orientation>('auto');
  const [margin, setMargin] = useState<Margin>('small');

  const handleFiles = useCallback(
    (files: File[]) => {
      const imageFiles = files.filter(isImageFile);
      if (imageFiles.length === 0) {
        setError(t.errorInvalid);
        return;
      }
      const newItems: ImageItem[] = imageFiles.map((f) => ({
        file: f,
        id: generateId(),
        preview: URL.createObjectURL(f),
      }));
      setImages((prev) => [...prev, ...newItems]);
      setResult(null);
      setError('');
    },
    [t.errorInvalid]
  );

  function removeImage(id: string) {
    setImages((prev) => {
      const item = prev.find((i) => i.id === id);
      if (item) URL.revokeObjectURL(item.preview);
      return prev.filter((i) => i.id !== id);
    });
    setResult(null);
  }

  function moveUp(index: number) {
    if (index === 0) return;
    setImages((prev) => {
      const arr = [...prev];
      [arr[index - 1], arr[index]] = [arr[index], arr[index - 1]];
      return arr;
    });
    setResult(null);
  }

  function moveDown(index: number) {
    setImages((prev) => {
      if (index >= prev.length - 1) return prev;
      const arr = [...prev];
      [arr[index], arr[index + 1]] = [arr[index + 1], arr[index]];
      return arr;
    });
    setResult(null);
  }

  async function createPdf() {
    if (images.length === 0) return;

    setProcessing(true);
    setProgress(5);
    setError('');

    try {
      const pdfDoc = await PDFDocument.create();
      const marginPx = MARGINS[margin];

      for (let i = 0; i < images.length; i++) {
        const imgFile = images[i].file;
        const prepared = await prepareImage(imgFile);
        let embeddedImg;
        try {
          embeddedImg = prepared.kind === 'jpeg'
            ? await pdfDoc.embedJpg(prepared.bytes)
            : await pdfDoc.embedPng(prepared.bytes);
        } catch {
          // Unusual encodings pdf-lib can't parse (e.g. some CMYK/arithmetic JPEGs): re-encode.
          embeddedImg = await pdfDoc.embedPng(await rasterize(imgFile, 'image/png'));
        }

        const imgWidth = embeddedImg.width;
        const imgHeight = embeddedImg.height;

        let pgWidth: number;
        let pgHeight: number;

        if (pageSize === 'fit') {
          pgWidth = imgWidth + marginPx * 2;
          pgHeight = imgHeight + marginPx * 2;
        } else {
          const dims = PAGE_SIZES[pageSize];
          let usePortrait: boolean;

          if (orientation === 'auto') {
            usePortrait = imgHeight >= imgWidth;
          } else {
            usePortrait = orientation === 'portrait';
          }

          pgWidth = usePortrait ? dims.width : dims.height;
          pgHeight = usePortrait ? dims.height : dims.width;
        }

        const page = pdfDoc.addPage([pgWidth, pgHeight]);

        const availWidth = pgWidth - marginPx * 2;
        const availHeight = pgHeight - marginPx * 2;

        let drawWidth: number;
        let drawHeight: number;

        if (pageSize === 'fit') {
          drawWidth = imgWidth;
          drawHeight = imgHeight;
        } else {
          const scaleX = availWidth / imgWidth;
          const scaleY = availHeight / imgHeight;
          const scaleFactor = Math.min(scaleX, scaleY, 1);
          drawWidth = imgWidth * scaleFactor;
          drawHeight = imgHeight * scaleFactor;
        }

        const x = marginPx + (availWidth - drawWidth) / 2;
        const y = marginPx + (availHeight - drawHeight) / 2;

        page.drawImage(embeddedImg, {
          x,
          y,
          width: drawWidth,
          height: drawHeight,
        });

        setProgress(5 + ((i + 1) / images.length) * 85);
      }

      const pdfBytes = await pdfDoc.save();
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
    for (const img of images) {
      URL.revokeObjectURL(img.preview);
    }
    setImages([]);
    setResult(null);
    setProgress(0);
    setError('');
  }

  const toolSlug = toolDefs.find((td) => td.id === 'images-to-pdf')?.slugs[locale] ?? 'images-to-pdf';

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
          accept="image/png,image/jpeg,image/webp,.png,.jpg,.jpeg,.webp"
          multiple
          onFiles={handleFiles}
          label={t.dropLabel}
          sublabel={t.dropSublabel}
          icon="image"
        />

        {images.length > 0 && (
          <div className="card space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-gray-900 dark:text-white">
                {t.imageCount.replace('{count}', String(images.length))}
              </h2>
              <button onClick={reset} className="text-sm text-red-500 hover:text-red-600 transition-colors">
                {t.clearAll}
              </button>
            </div>

            {/* Image list with reorder */}
            <div className="space-y-2">
              {images.map((img, index) => (
                <div
                  key={img.id}
                  className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800/50 rounded-xl"
                >
                  <img
                    src={img.preview}
                    alt={img.file.name}
                    className="w-12 h-12 object-cover rounded-lg flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                      {img.file.name}
                    </p>
                    <p className="text-xs text-gray-500">{formatFileSize(img.file.size)}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => moveUp(index)}
                      disabled={index === 0}
                      className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 disabled:opacity-30"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" />
                      </svg>
                    </button>
                    <button
                      onClick={() => moveDown(index)}
                      disabled={index === images.length - 1}
                      className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 disabled:opacity-30"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                      </svg>
                    </button>
                    <button
                      onClick={() => removeImage(img.id)}
                      className="p-1 text-red-400 hover:text-red-600"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Options */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  {t.pageSize}
                </label>
                <select
                  value={pageSize}
                  onChange={(e) => setPageSize(e.target.value as PageSize)}
                  className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white px-3 py-2 text-sm"
                >
                  <option value="a4">{t.a4}</option>
                  <option value="letter">{t.letter}</option>
                  <option value="fit">{t.fitToImage}</option>
                </select>
              </div>

              {pageSize !== 'fit' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {t.orientation}
                  </label>
                  <select
                    value={orientation}
                    onChange={(e) => setOrientation(e.target.value as Orientation)}
                    className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white px-3 py-2 text-sm"
                  >
                    <option value="auto">{t.auto}</option>
                    <option value="portrait">{t.portrait}</option>
                    <option value="landscape">{t.landscape}</option>
                  </select>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  {t.margin}
                </label>
                <select
                  value={margin}
                  onChange={(e) => setMargin(e.target.value as Margin)}
                  className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white px-3 py-2 text-sm"
                >
                  <option value="none">{t.noMargin}</option>
                  <option value="small">{t.smallMargin}</option>
                  <option value="medium">{t.mediumMargin}</option>
                </select>
              </div>
            </div>

            {processing && <ProgressBar progress={progress} label={t.creating} />}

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
                  <span className="font-semibold">{t.createComplete}</span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {t.imageCount.replace('{count}', String(images.length))} &middot; {formatFileSize(result.length)}
                </p>
              </div>
            )}

            <div className="flex flex-wrap gap-3">
              {!result && !processing && (
                <button onClick={createPdf} className="btn-primary">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m3.75 9v6m3-3H9m1.5-12H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                  </svg>
                  {t.creating.replace('...', '')} PDF
                </button>
              )}
              {result && (
                <DownloadButton
                  data={result}
                  filename="images-combined.pdf"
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

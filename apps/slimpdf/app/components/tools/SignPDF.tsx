'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import FileDropZone from '../FileDropZone';
import ProgressBar from '../ProgressBar';
import DownloadButton from '../DownloadButton';
import { formatFileSize } from '../../utils/format';
import { isPdfFile, loadPdf } from '../../utils/files';
import { ui } from '../../i18n/ui';
import { tools as toolDefs, type Locale } from '../../i18n/config';
import type { ToolEditorialContent } from '../../i18n/dictionaries';

export interface SignToolTranslations {
  title: string;
  description: string;
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string[];
  dropLabel: string;
  dropSublabel: string;
  changeFile: string;
  drawSignature: string;
  clearSignature: string;
  signPage: string;
  pageNumber: string;
  signing: string;
  errorInvalid: string;
  errorFailed: string;
  errorNoSignature: string;
  signComplete: string;
  downloadBtn: string;
  pageCount: string;
  applySignature: string;
  signaturePosition: string;
  signatureSize: string;
}

interface Props {
  locale: Locale;
  t: SignToolTranslations;
  editorial: ToolEditorialContent;
}

export default function SignPDF({ locale, t, editorial }: Props) {
  const [file, setFile] = useState<File | null>(null);
  const [pageCount, setPageCount] = useState(0);
  const [selectedPage, setSelectedPage] = useState(1);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<Uint8Array | null>(null);
  const [error, setError] = useState('');
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasSignature, setHasSignature] = useState(false);
  const [sigSize, setSigSize] = useState<'small' | 'medium' | 'large'>('medium');
  const [sigPosition, setSigPosition] = useState<'bottom-right' | 'bottom-left' | 'bottom-center'>('bottom-right');
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleFiles = useCallback(
    async (files: File[]) => {
      const pdf = files.find(isPdfFile);
      if (!pdf) {
        setError(t.errorInvalid);
        return;
      }
      setFile(pdf);
      setResult(null);
      setError('');
      try {
        const arrayBuffer = await pdf.arrayBuffer();
        const doc = await loadPdf(arrayBuffer);
        const count = doc.getPageCount();
        setPageCount(count);
        setSelectedPage(count); // default to last page
      } catch {
        setError(t.errorFailed);
        setFile(null);
      }
    },
    [t.errorInvalid, t.errorFailed]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    // Keep the canvas transparent: a white fill would be embedded in the PDF
    // as an opaque rectangle covering the page content under the signature.
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }, [file]);

  function getCanvasPos(e: React.MouseEvent | React.TouchEvent) {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    if ('touches' in e) {
      const touch = e.touches[0];
      return {
        x: (touch.clientX - rect.left) * scaleX,
        y: (touch.clientY - rect.top) * scaleY,
      };
    }
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  }

  function startDraw(e: React.MouseEvent | React.TouchEvent) {
    e.preventDefault();
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d')!;
    const pos = getCanvasPos(e);
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#000000';
    setIsDrawing(true);
  }

  function draw(e: React.MouseEvent | React.TouchEvent) {
    if (!isDrawing) return;
    e.preventDefault();
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d')!;
    const pos = getCanvasPos(e);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
    setHasSignature(true);
  }

  function stopDraw() {
    setIsDrawing(false);
  }

  function clearCanvas() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasSignature(false);
  }

  async function signPdf() {
    if (!file) return;
    if (!hasSignature) {
      setError(t.errorNoSignature);
      return;
    }

    setProcessing(true);
    setProgress(10);
    setError('');

    try {
      const canvas = canvasRef.current!;
      const sigDataUrl = canvas.toDataURL('image/png');
      const sigBytes = Uint8Array.from(atob(sigDataUrl.split(',')[1]), (c) => c.charCodeAt(0));

      setProgress(20);

      const arrayBuffer = await file.arrayBuffer();
      const pdfDoc = await loadPdf(arrayBuffer);

      setProgress(40);

      const sigImage = await pdfDoc.embedPng(sigBytes);
      const page = pdfDoc.getPage(selectedPage - 1);
      // Position relative to the visible area (CropBox), whose origin may not be (0,0).
      const { x: boxX, y: boxY, width: pageWidth } = page.getCropBox();

      const sizeMultiplier = sigSize === 'small' ? 0.15 : sigSize === 'large' ? 0.35 : 0.25;
      const sigWidth = pageWidth * sizeMultiplier;
      const sigHeight = sigWidth * (canvas.height / canvas.width);

      const margin = 40;
      let x: number;
      if (sigPosition === 'bottom-left') {
        x = margin;
      } else if (sigPosition === 'bottom-center') {
        x = (pageWidth - sigWidth) / 2;
      } else {
        x = pageWidth - sigWidth - margin;
      }
      const y = margin;

      setProgress(60);

      page.drawImage(sigImage, {
        x: boxX + x,
        y: boxY + y,
        width: sigWidth,
        height: sigHeight,
      });

      setProgress(80);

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
    setFile(null);
    setPageCount(0);
    setSelectedPage(1);
    setResult(null);
    setProgress(0);
    setError('');
    setHasSignature(false);
  }

  const toolSlug = toolDefs.find((td) => td.id === 'sign-pdf')?.slugs[locale] ?? 'sign-pdf';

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
              <div>
                <h2 className="font-semibold text-gray-900 dark:text-white">{file.name}</h2>
                <p className="text-sm text-gray-500">
                  {formatFileSize(file.size)} &middot; {t.pageCount.replace('{count}', String(pageCount))}
                </p>
              </div>
              <button onClick={reset} className="text-sm text-brand-500 hover:text-brand-600 transition-colors">
                {t.changeFile}
              </button>
            </div>

            {/* Signature Canvas */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {t.drawSignature}
              </label>
              <div className="border-2 border-gray-300 dark:border-gray-600 rounded-xl overflow-hidden bg-white">
                <canvas
                  ref={canvasRef}
                  width={800}
                  height={300}
                  className="w-full cursor-crosshair touch-none"
                  style={{ maxWidth: '100%', height: 'auto' }}
                  onMouseDown={startDraw}
                  onMouseMove={draw}
                  onMouseUp={stopDraw}
                  onMouseLeave={stopDraw}
                  onTouchStart={startDraw}
                  onTouchMove={draw}
                  onTouchEnd={stopDraw}
                />
              </div>
              <button
                onClick={clearCanvas}
                className="mt-2 text-sm text-red-500 hover:text-red-600 transition-colors"
              >
                {t.clearSignature}
              </button>
            </div>

            {/* Options */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  {t.signPage}
                </label>
                <select
                  value={selectedPage}
                  onChange={(e) => setSelectedPage(Number(e.target.value))}
                  className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white px-3 py-2 text-sm"
                >
                  {Array.from({ length: pageCount }, (_, i) => (
                    <option key={i + 1} value={i + 1}>
                      {t.pageNumber.replace('{n}', String(i + 1))}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  {t.signaturePosition}
                </label>
                <select
                  value={sigPosition}
                  onChange={(e) => setSigPosition(e.target.value as typeof sigPosition)}
                  className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white px-3 py-2 text-sm"
                >
                  <option value="bottom-right">{ui[locale].bottomRight}</option>
                  <option value="bottom-center">{ui[locale].bottomCenter}</option>
                  <option value="bottom-left">{ui[locale].bottomLeft}</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  {t.signatureSize}
                </label>
                <select
                  value={sigSize}
                  onChange={(e) => setSigSize(e.target.value as typeof sigSize)}
                  className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white px-3 py-2 text-sm"
                >
                  <option value="small">{ui[locale].small}</option>
                  <option value="medium">{ui[locale].medium}</option>
                  <option value="large">{ui[locale].large}</option>
                </select>
              </div>
            </div>

            {processing && <ProgressBar progress={progress} label={t.signing} />}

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
                  <span className="font-semibold">{t.signComplete}</span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {formatFileSize(result.length)}
                </p>
              </div>
            )}

            <div className="flex flex-wrap gap-3">
              {!result && !processing && (
                <button onClick={signPdf} className="btn-primary">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
                  </svg>
                  {t.applySignature}
                </button>
              )}
              {result && (
                <DownloadButton
                  data={result}
                  filename={`signed-${file.name}`}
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

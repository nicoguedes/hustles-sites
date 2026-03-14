'use client';

import { useState, useCallback, useRef } from 'react';
import AdSlot from '../../../components/AdSlot';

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

function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  const k = 1024;
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  const size = bytes / Math.pow(k, i);
  return `${size.toFixed(i === 0 ? 0 : 1)} ${units[i]}`;
}

function generateId(): string {
  return Math.random().toString(36).substring(2, 10);
}

export default function ConverterImagemPage() {
  const [images, setImages] = useState<ImageItem[]>([]);
  const [targetFormat, setTargetFormat] = useState<TargetFormat>('image/jpeg');
  const [quality, setQuality] = useState(90);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = useCallback((files: File[]) => {
    const imageFiles = files.filter((f) => f.type.startsWith('image/'));
    if (imageFiles.length === 0) {
      setError('Por favor, selecione arquivos de imagem válidos.');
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
  }, []);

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
      setError('Erro ao converter uma ou mais imagens.');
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
        if (!ctx) return reject(new Error('Canvas não suportado'));

        if (targetFormat === 'image/jpeg' || targetFormat === 'image/bmp') {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }

        ctx.drawImage(img, 0, 0);

        const isLossy = targetFormat === 'image/jpeg' || targetFormat === 'image/webp';
        canvas.toBlob(
          (blob) => (blob ? resolve(blob) : reject(new Error('Conversão falhou'))),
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Converter Formato de Imagem', description: 'Converta imagens entre formatos JPEG, PNG, WebP e BMP instantaneamente.', url: 'https://slimpdf.org/pt-br/ferramentas/converter-imagem', applicationCategory: 'UtilityApplication', operatingSystem: 'Any', inLanguage: 'pt-BR', offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' } }) }} />
      <div className="max-w-3xl mx-auto text-center mb-10">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white">
          Converter Formato de Imagem
        </h1>
        <p className="mt-3 text-lg text-gray-600 dark:text-gray-400">
          Converta imagens entre formatos JPEG, PNG, WebP e BMP instantaneamente.
        </p>
      </div>

      <AdSlot format="banner" className="mb-8" />

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-8">
        <div className="space-y-6">
          {/* Drop Zone */}
          <div
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => { e.preventDefault(); setDragOver(false); const f = Array.from(e.dataTransfer.files); if (f.length > 0) handleFiles(f); }}
            onClick={() => inputRef.current?.click()}
            className={`drop-zone group ${dragOver ? 'drag-over' : ''}`}
          >
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={(e) => { const f = Array.from(e.target.files || []); if (f.length > 0) handleFiles(f); if (inputRef.current) inputRef.current.value = ''; }}
              className="hidden"
            />
            <div className="flex flex-col items-center gap-4 py-8">
              <div className="w-16 h-16 rounded-2xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                <svg className="w-8 h-8 text-blue-500" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z" />
                </svg>
              </div>
              <div>
                <p className="text-lg font-semibold text-gray-700 dark:text-gray-300">Arraste suas imagens aqui</p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">JPEG, PNG, WebP, BMP — conversão em lote suportada</p>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-400 dark:text-gray-500">
                <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 1a4.5 4.5 0 00-4.5 4.5V9H5a2 2 0 00-2 2v6a2 2 0 002 2h10a2 2 0 002-2v-6a2 2 0 00-2-2h-.5V5.5A4.5 4.5 0 0010 1zm3 8V5.5a3 3 0 10-6 0V9h6z" clipRule="evenodd" />
                </svg>
                Os arquivos são processados localmente e nunca são enviados
              </div>
            </div>
          </div>

          {images.length > 0 && (
            <div className="card space-y-6">
              {/* Format Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Formato de destino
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
                    <span>Qualidade</span>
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
                        Baixar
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

              {/* Progress */}
              {processing && (
                <div className="w-full">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Convertendo imagens...</span>
                    <span className="text-sm text-gray-500">{Math.round(progress)}%</span>
                  </div>
                  <div className="w-full h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-brand-500 to-red-500 rounded-full transition-all duration-300 ease-out" style={{ width: `${Math.min(100, Math.max(0, progress))}%` }} />
                  </div>
                </div>
              )}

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
                    Converter {images.length} imagem{images.length !== 1 ? 'ns' : ''} para {formatLabels[targetFormat]}
                  </button>
                )}
                {allDone && (
                  <>
                    <button onClick={downloadAll} className="btn-primary text-lg px-8 py-4">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                      </svg>
                      Baixar tudo
                    </button>
                    <button onClick={reset} className="btn-secondary">
                      Recomeçar
                    </button>
                  </>
                )}
              </div>
            </div>
          )}

          <AdSlot format="rectangle" className="mt-8" />
        </div>

        <div className="hidden lg:block">
          <AdSlot format="sidebar" className="sticky top-24" />
        </div>
      </div>
    </div>
  );
}

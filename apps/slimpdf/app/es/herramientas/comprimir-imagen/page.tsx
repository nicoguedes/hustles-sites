'use client';

import { useState, useCallback, useRef } from 'react';
import AdSlot from '../../../components/AdSlot';

interface ImageItem {
  id: string;
  file: File;
  preview: string;
  compressed: Blob | null;
  compressedSize: number;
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

function porcentajeReduccion(original: number, comprimido: number): number {
  if (original === 0) return 0;
  return Math.round(((original - comprimido) / original) * 100);
}

export default function ComprimirImagenPage() {
  const [images, setImages] = useState<ImageItem[]>([]);
  const [quality, setQuality] = useState(75);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = useCallback((files: File[]) => {
    const imageFiles = files.filter((f) => f.type.startsWith('image/'));
    if (imageFiles.length === 0) {
      setError('Por favor selecciona archivos de imagen válidos (JPEG, PNG, WebP).');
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
  }, []);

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
      const updated: ImageItem[] = [];

      for (let i = 0; i < images.length; i++) {
        const item = images[i];
        const compressed = await compressImage(item.file, quality / 100);
        updated.push({
          ...item,
          compressed,
          compressedSize: compressed.size,
        });
        setProgress(((i + 1) / images.length) * 100);
      }

      setImages(updated);
    } catch (err) {
      console.error(err);
      setError('Error al comprimir una o más imágenes.');
    } finally {
      setProcessing(false);
    }
  }

  async function compressImage(file: File, q: number): Promise<Blob> {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        const ctx = canvas.getContext('2d');
        if (!ctx) return reject(new Error('Canvas no soportado'));
        ctx.drawImage(img, 0, 0);

        const mimeType = file.type === 'image/png' && q > 0.9 ? 'image/png' : 'image/jpeg';
        canvas.toBlob(
          (blob) => {
            if (blob) resolve(blob);
            else reject(new Error('Compresión fallida'));
          },
          mimeType,
          q
        );
      };
      img.onerror = reject;
      img.src = URL.createObjectURL(file);
    });
  }

  function downloadOne(item: ImageItem) {
    if (!item.compressed) return;
    const url = URL.createObjectURL(item.compressed);
    const a = document.createElement('a');
    a.href = url;
    const ext = item.compressed.type === 'image/png' ? '.png' : '.jpg';
    a.download = `comprimida-${item.file.name.replace(/\.[^.]+$/, '')}${ext}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function downloadAll() {
    images.forEach((item) => {
      if (item.compressed) downloadOne(item);
    });
  }

  const allDone = images.length > 0 && images.every((i) => i.compressed);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Comprimir Imágenes', description: 'Reduce el tamaño de imágenes JPEG, PNG y WebP preservando la calidad visual.', url: 'https://slimpdf.org/es/herramientas/comprimir-imagen', applicationCategory: 'UtilityApplication', operatingSystem: 'Any', inLanguage: 'es', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } }) }} />
      <div className="max-w-3xl mx-auto text-center mb-10">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white">
          Comprimir Imágenes
        </h1>
        <p className="mt-3 text-lg text-gray-600 dark:text-gray-400">
          Reduce el tamaño de imágenes JPEG, PNG y WebP preservando la calidad visual.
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
              accept="image/jpeg,image/png,image/webp"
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
                <p className="text-lg font-semibold text-gray-700 dark:text-gray-300">Arrastra tus imágenes aquí</p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">JPEG, PNG o WebP — múltiples archivos soportados</p>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-400 dark:text-gray-500">
                <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 1a4.5 4.5 0 00-4.5 4.5V9H5a2 2 0 00-2 2v6a2 2 0 002 2h10a2 2 0 002-2v-6a2 2 0 00-2-2h-.5V5.5A4.5 4.5 0 0010 1zm3 8V5.5a3 3 0 10-6 0V9h6z" clipRule="evenodd" />
                </svg>
                Los archivos se procesan localmente y nunca se suben
              </div>
            </div>
          </div>

          {images.length > 0 && (
            <div className="card space-y-6">
              {/* Quality Slider */}
              <div>
                <label className="flex items-center justify-between text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  <span>Calidad</span>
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
                  <span>Archivo más pequeño</span>
                  <span>Mejor calidad</span>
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
                              (-{porcentajeReduccion(item.file.size, item.compressedSize)}%)
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                    {item.compressed && (
                      <button onClick={() => downloadOne(item)} className="btn-secondary text-xs px-3 py-1.5">
                        Descargar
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
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Comprimiendo imágenes...</span>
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
                  <button onClick={compressAll} className="btn-primary">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 9V4.5M9 9H4.5M9 9L3.75 3.75M9 15v4.5M9 15H4.5M9 15l-5.25 5.25M15 9h4.5M15 9V4.5M15 9l5.25-5.25M15 15h4.5M15 15v4.5m0-4.5l5.25 5.25" />
                    </svg>
                    Comprimir {images.length} imagen{images.length !== 1 ? 'es' : ''}
                  </button>
                )}
                {allDone && (
                  <button onClick={downloadAll} className="btn-primary text-lg px-8 py-4">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                    </svg>
                    Descargar todo
                  </button>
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

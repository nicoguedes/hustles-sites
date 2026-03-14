'use client';

import { useState, useCallback } from 'react';
import FileDropZone from '../../../components/FileDropZone';
import ProgressBar from '../../../components/ProgressBar';
import AdSlot from '../../../components/AdSlot';
import { formatFileSize, generateId } from '../../../utils/format';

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

export default function ConvertirImagePage() {
  const [images, setImages] = useState<ImageItem[]>([]);
  const [targetFormat, setTargetFormat] = useState<TargetFormat>('image/jpeg');
  const [quality, setQuality] = useState(90);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');

  const handleFiles = useCallback((files: File[]) => {
    const imageFiles = files.filter((f) => f.type.startsWith('image/'));
    if (imageFiles.length === 0) {
      setError('Veuillez sélectionner des fichiers image valides.');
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
      setError('Impossible de convertir une ou plusieurs images.');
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
        if (!ctx) return reject(new Error('Canvas non supporté'));

        if (targetFormat === 'image/jpeg' || targetFormat === 'image/bmp') {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }

        ctx.drawImage(img, 0, 0);

        const isLossy = targetFormat === 'image/jpeg' || targetFormat === 'image/webp';
        canvas.toBlob(
          (blob) => (blob ? resolve(blob) : reject(new Error('Conversion échouée'))),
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Convertir Image', description: 'Convertir instantanément des images entre les formats JPEG, PNG, WebP et BMP.', url: 'https://slimpdf.org/fr/outils/convertir-image', applicationCategory: 'UtilityApplication', operatingSystem: 'Any', inLanguage: 'fr', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } }) }} />
      <div className="max-w-3xl mx-auto text-center mb-10">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white">
          Convertir Image
        </h1>
        <p className="mt-3 text-lg text-gray-600 dark:text-gray-400">
          Convertir instantanément des images entre les formats JPEG, PNG, WebP et BMP.
        </p>
      </div>

      <AdSlot format="banner" className="mb-8" />

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-8">
        <div className="space-y-6">
          <FileDropZone
            accept="image/*"
            multiple
            onFiles={handleFiles}
            label="Déposez vos images ici"
            sublabel="JPEG, PNG, WebP, BMP — conversion par lots supportée"
            icon="image"
          />

          {images.length > 0 && (
            <div className="card space-y-6">
              {/* Sélection du format */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Format cible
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

              {/* Qualité pour les formats avec perte */}
              {isLossy && (
                <div>
                  <label className="flex items-center justify-between text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    <span>Qualité</span>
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

              {/* Liste des images */}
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
                        Télécharger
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

              {processing && <ProgressBar progress={progress} label="Conversion des images en cours..." />}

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
                    Convertir {images.length} image{images.length !== 1 ? 's' : ''} en {formatLabels[targetFormat]}
                  </button>
                )}
                {allDone && (
                  <>
                    <button onClick={downloadAll} className="btn-primary text-lg px-8 py-4">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                      </svg>
                      Tout télécharger
                    </button>
                    <button onClick={reset} className="btn-secondary">
                      Recommencer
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

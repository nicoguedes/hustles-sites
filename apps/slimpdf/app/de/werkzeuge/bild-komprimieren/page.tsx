'use client';

import { useState, useCallback } from 'react';
import FileDropZone from '../../../components/FileDropZone';
import ProgressBar from '../../../components/ProgressBar';
import AdSlot from '../../../components/AdSlot';
import { formatFileSize, generateId, percentReduction } from '../../../utils/format';

interface ImageItem {
  id: string;
  file: File;
  preview: string;
  compressed: Blob | null;
  compressedSize: number;
}

export default function BildKomprimierenPage() {
  const [images, setImages] = useState<ImageItem[]>([]);
  const [quality, setQuality] = useState(75);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');

  const handleFiles = useCallback((files: File[]) => {
    const imageFiles = files.filter((f) => f.type.startsWith('image/'));
    if (imageFiles.length === 0) {
      setError('Bitte wählen Sie gültige Bilddateien aus (JPEG, PNG, WebP).');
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
      setError('Ein oder mehrere Bilder konnten nicht komprimiert werden.');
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
        if (!ctx) return reject(new Error('Canvas nicht unterstützt'));
        ctx.drawImage(img, 0, 0);

        const mimeType = file.type === 'image/png' && q > 0.9 ? 'image/png' : 'image/jpeg';
        canvas.toBlob(
          (blob) => {
            if (blob) resolve(blob);
            else reject(new Error('Komprimierung fehlgeschlagen'));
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
    a.download = `komprimiert-${item.file.name.replace(/\.[^.]+$/, '')}${ext}`;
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Bild komprimieren', description: 'JPEG-, PNG- und WebP-Dateien verkleinern und dabei die visuelle Qualität beibehalten.', url: 'https://slimpdf.org/de/werkzeuge/bild-komprimieren', applicationCategory: 'UtilityApplication', operatingSystem: 'Any', inLanguage: 'de', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } }) }} />
      <div className="max-w-3xl mx-auto text-center mb-10">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white">
          Bild komprimieren
        </h1>
        <p className="mt-3 text-lg text-gray-600 dark:text-gray-400">
          JPEG-, PNG- und WebP-Dateien verkleinern und dabei die visuelle Qualität beibehalten.
        </p>
      </div>

      <AdSlot format="banner" className="mb-8" />

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-8">
        <div className="space-y-6">
          <FileDropZone
            accept="image/jpeg,image/png,image/webp"
            multiple
            onFiles={handleFiles}
            label="Bilder hier ablegen"
            sublabel="JPEG, PNG oder WebP — mehrere Dateien unterstützt"
            icon="image"
          />

          {images.length > 0 && (
            <div className="card space-y-6">
              {/* Qualitätsregler */}
              <div>
                <label className="flex items-center justify-between text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  <span>Qualität</span>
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
                  <span>Kleinere Datei</span>
                  <span>Bessere Qualität</span>
                </div>
              </div>

              {/* Bilderliste */}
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
                        <span>Vorher: {formatFileSize(item.file.size)}</span>
                        {item.compressed && (
                          <>
                            <span className="text-gray-300 dark:text-gray-600">-&gt;</span>
                            <span className="text-green-600 font-medium">Nachher: {formatFileSize(item.compressedSize)}</span>
                            <span className="text-brand-500 font-medium">
                              (-{percentReduction(item.file.size, item.compressedSize)}%)
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                    {item.compressed && (
                      <button onClick={() => downloadOne(item)} className="btn-secondary text-xs px-3 py-1.5">
                        Herunterladen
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

              {processing && <ProgressBar progress={progress} label="Bilder werden komprimiert..." />}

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
                    {images.length} Bild{images.length !== 1 ? 'er' : ''} komprimieren
                  </button>
                )}
                {allDone && (
                  <button onClick={downloadAll} className="btn-primary text-lg px-8 py-4">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                    </svg>
                    Alle herunterladen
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

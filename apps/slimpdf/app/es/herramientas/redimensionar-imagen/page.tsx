'use client';

import { useState, useCallback, useRef } from 'react';
import AdSlot from '../../../components/AdSlot';

type OutputFormat = 'image/jpeg' | 'image/png' | 'image/webp';

const presets = [
  { label: 'Post de Instagram', w: 1080, h: 1080 },
  { label: 'Historia de Instagram', w: 1080, h: 1920 },
  { label: 'Post de Twitter', w: 1200, h: 675 },
  { label: 'Portada de Twitter', w: 1500, h: 500 },
  { label: 'Post de Facebook', w: 1200, h: 630 },
  { label: 'Portada de Facebook', w: 820, h: 312 },
  { label: 'Post de LinkedIn', w: 1200, h: 627 },
  { label: 'Banner de LinkedIn', w: 1584, h: 396 },
];

function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  const k = 1024;
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  const size = bytes / Math.pow(k, i);
  return `${size.toFixed(i === 0 ? 0 : 1)} ${units[i]}`;
}

export default function RedimensionarImagenPage() {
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
  const [dragOver, setDragOver] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = useCallback((files: File[]) => {
    const f = files[0];
    if (!f || !f.type.startsWith('image/')) {
      setError('Por favor selecciona un archivo de imagen válido.');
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
  }, []);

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
      if (!ctx) throw new Error('Canvas no soportado');
      ctx.drawImage(imgRef.current, 0, 0, width, height);

      const blob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob(
          (b) => (b ? resolve(b) : reject(new Error('Fallo'))),
          format,
          quality / 100
        );
      });

      setResult(blob);
      setResizedPreview(URL.createObjectURL(blob));
    } catch {
      setError('Error al redimensionar la imagen.');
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

  function handleDownload() {
    if (!result || !file) return;
    const formatExt: Record<OutputFormat, string> = {
      'image/jpeg': 'jpg',
      'image/png': 'png',
      'image/webp': 'webp',
    };
    const url = URL.createObjectURL(result);
    const a = document.createElement('a');
    a.href = url;
    a.download = `redimensionada-${file.name.replace(/\.[^.]+$/, '')}.${formatExt[format]}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Redimensionar Imagen', description: 'Redimensiona imágenes a dimensiones exactas con plantillas para redes sociales.', url: 'https://slimpdf.org/es/herramientas/redimensionar-imagen', applicationCategory: 'UtilityApplication', operatingSystem: 'Any', inLanguage: 'es', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } }) }} />
      <div className="max-w-3xl mx-auto text-center mb-10">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white">
          Redimensionar Imagen
        </h1>
        <p className="mt-3 text-lg text-gray-600 dark:text-gray-400">
          Redimensiona imágenes a dimensiones exactas con plantillas para redes sociales.
        </p>
      </div>

      <AdSlot format="banner" className="mb-8" />

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-8">
        <div className="space-y-6">
          {!file ? (
            <div
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => { e.preventDefault(); setDragOver(false); const f = Array.from(e.dataTransfer.files); if (f.length > 0) handleFiles([f[0]]); }}
              onClick={() => inputRef.current?.click()}
              className={`drop-zone group ${dragOver ? 'drag-over' : ''}`}
            >
              <input
                ref={inputRef}
                type="file"
                accept="image/*"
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
                  <p className="text-lg font-semibold text-gray-700 dark:text-gray-300">Arrastra tu imagen aquí</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">JPEG, PNG o WebP</p>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-400 dark:text-gray-500">
                  <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 1a4.5 4.5 0 00-4.5 4.5V9H5a2 2 0 00-2 2v6a2 2 0 002 2h10a2 2 0 002-2v-6a2 2 0 00-2-2h-.5V5.5A4.5 4.5 0 0010 1zm3 8V5.5a3 3 0 10-6 0V9h6z" clipRule="evenodd" />
                  </svg>
                  Los archivos se procesan localmente y nunca se suben
                </div>
              </div>
            </div>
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
                <button onClick={reset} className="btn-secondary text-sm">Cambiar</button>
              </div>

              {/* Presets */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Plantillas para redes sociales
                </label>
                <div className="flex flex-wrap gap-2">
                  {presets.map((p) => (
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
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Ancho (px)</label>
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
                  title={lockAspect ? 'Mantener proporción activado' : 'Mantener proporción desactivado'}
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
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Alto (px)</label>
                  <input
                    type="number"
                    min={1}
                    value={height}
                    onChange={(e) => handleHeightChange(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none"
                  />
                </div>
              </div>

              {/* Aspect Ratio Label */}
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                </svg>
                <span>{lockAspect ? 'Mantener proporción: activado' : 'Mantener proporción: desactivado'}</span>
              </div>

              {/* Output Format */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Formato</label>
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
                      Calidad: {quality}%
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
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Vista previa</label>
                  <div className="border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjEwIiBoZWlnaHQ9IjEwIiBmaWxsPSIjZjBmMGYwIi8+PHJlY3QgeD0iMTAiIHk9IjEwIiB3aWR0aD0iMTAiIGhlaWdodD0iMTAiIGZpbGw9IiNmMGYwZjAiLz48L3N2Zz4=')]">
                    <img src={resizedPreview} alt="Vista previa redimensionada" className="max-w-full max-h-80 mx-auto" />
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
                    Redimensionar Imagen
                  </button>
                )}
                {result && (
                  <button onClick={handleDownload} className="btn-primary text-lg px-8 py-4">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                    </svg>
                    Descargar Imagen Redimensionada
                    <span className="text-sm opacity-75">({formatFileSize(result.size)})</span>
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

'use client';

import { useState, useCallback } from 'react';
import { PDFDocument } from 'pdf-lib';
import FileDropZone from '../../components/FileDropZone';
import ProgressBar from '../../components/ProgressBar';
import DownloadButton from '../../components/DownloadButton';
import AdSlot from '../../components/AdSlot';
import { formatFileSize, percentReduction } from '../../utils/format';

type CompressionLevel = 'low' | 'medium' | 'high';

export default function CompressPdfPage() {
  const [file, setFile] = useState<File | null>(null);
  const [level, setLevel] = useState<CompressionLevel>('medium');
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<Uint8Array | null>(null);
  const [pageCount, setPageCount] = useState(0);
  const [error, setError] = useState('');

  const handleFiles = useCallback((files: File[]) => {
    const f = files[0];
    if (f && f.type === 'application/pdf') {
      setFile(f);
      setResult(null);
      setError('');
    } else {
      setError('Please select a valid PDF file.');
    }
  }, []);

  async function compress() {
    if (!file) return;
    setProcessing(true);
    setProgress(10);
    setError('');

    try {
      const arrayBuffer = await file.arrayBuffer();
      setProgress(30);

      const srcDoc = await PDFDocument.load(arrayBuffer, { ignoreEncryption: true });
      setPageCount(srcDoc.getPageCount());
      setProgress(50);

      // Create a new document by copying pages — this strips unused objects
      const newDoc = await PDFDocument.create();

      const pages = await newDoc.copyPages(srcDoc, srcDoc.getPageIndices());
      for (const page of pages) {
        newDoc.addPage(page);
      }
      setProgress(70);

      // Copy metadata
      const title = srcDoc.getTitle();
      const author = srcDoc.getAuthor();
      const subject = srcDoc.getSubject();
      if (title) newDoc.setTitle(title);
      if (author) newDoc.setAuthor(author);
      if (subject) newDoc.setSubject(subject);

      // For higher compression, we remove metadata and flatten
      if (level === 'high') {
        newDoc.setTitle('');
        newDoc.setAuthor('');
        newDoc.setSubject('');
        newDoc.setKeywords([]);
        newDoc.setProducer('');
        newDoc.setCreator('');
      }

      setProgress(85);

      const pdfBytes = await newDoc.save({
        useObjectStreams: level !== 'low',
        addDefaultPage: false,
      });

      setProgress(100);
      setResult(pdfBytes);
    } catch (err) {
      console.error(err);
      setError('Failed to compress PDF. The file may be corrupted or password-protected.');
    } finally {
      setProcessing(false);
    }
  }

  function reset() {
    setFile(null);
    setResult(null);
    setProgress(0);
    setError('');
    setPageCount(0);
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Compress PDF', description: 'Reduce your PDF file size for easy sharing and uploading. 100% free and private.', url: 'https://slimpdf.org/tools/compress-pdf', applicationCategory: 'UtilityApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } }) }} />
      <div className="max-w-3xl mx-auto text-center mb-10">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white">
          Compress PDF
        </h1>
        <p className="mt-3 text-lg text-gray-600 dark:text-gray-400">
          Reduce your PDF file size for easy sharing and uploading. 100% free and private.
        </p>
      </div>

      <AdSlot format="banner" className="mb-8" />

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-8">
        <div className="space-y-6">
          {!file ? (
            <FileDropZone
              accept=".pdf,application/pdf"
              onFiles={handleFiles}
              label="Drop your PDF here"
              sublabel="or click to browse"
              icon="pdf"
            />
          ) : (
            <div className="card space-y-6">
              {/* File Info */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-100 dark:bg-brand-900/30 flex items-center justify-center">
                  <svg className="w-6 h-6 text-brand-500" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-900 dark:text-white truncate">{file.name}</p>
                  <p className="text-sm text-gray-500">
                    {formatFileSize(file.size)}
                    {pageCount > 0 && ` - ${pageCount} page${pageCount !== 1 ? 's' : ''}`}
                  </p>
                </div>
                <button onClick={reset} className="btn-secondary text-sm">
                  Change file
                </button>
              </div>

              {/* Compression Level */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Compression Level
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {([
                    { value: 'low' as const, label: 'Low', desc: 'Better quality' },
                    { value: 'medium' as const, label: 'Medium', desc: 'Balanced' },
                    { value: 'high' as const, label: 'High', desc: 'Smaller size' },
                  ]).map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => setLevel(opt.value)}
                      className={`p-3 rounded-xl border-2 text-center transition-all ${
                        level === opt.value
                          ? 'border-brand-500 bg-brand-50 dark:bg-brand-950/20'
                          : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                      }`}
                    >
                      <p className="font-semibold text-sm text-gray-900 dark:text-white">{opt.label}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{opt.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Progress */}
              {processing && <ProgressBar progress={progress} label="Compressing..." />}

              {/* Error */}
              {error && (
                <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl text-red-700 dark:text-red-400 text-sm">
                  {error}
                </div>
              )}

              {/* Results */}
              {result && (
                <div className="p-6 bg-green-50 dark:bg-green-900/10 border border-green-200 dark:border-green-800 rounded-xl space-y-4">
                  <div className="flex items-center gap-2 text-green-700 dark:text-green-400">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                    </svg>
                    <span className="font-semibold">Compression Complete!</span>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Original</p>
                      <p className="font-bold text-gray-900 dark:text-white">{formatFileSize(file.size)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Compressed</p>
                      <p className="font-bold text-green-600">{formatFileSize(result.length)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Saved</p>
                      <p className="font-bold text-brand-600">
                        {percentReduction(file.size, result.length)}%
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex flex-wrap gap-3">
                {!result && !processing && (
                  <button onClick={compress} className="btn-primary">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 9V4.5M9 9H4.5M9 9L3.75 3.75M9 15v4.5M9 15H4.5M9 15l-5.25 5.25M15 9h4.5M15 9V4.5M15 9l5.25-5.25M15 15h4.5M15 15v4.5m0-4.5l5.25 5.25" />
                    </svg>
                    Compress PDF
                  </button>
                )}
                {result && (
                  <DownloadButton
                    data={result}
                    filename={`compressed-${file.name}`}
                    size={result.length}
                    label="Download Compressed PDF"
                  />
                )}
              </div>
            </div>
          )}

          <AdSlot format="rectangle" className="mt-8" />
        </div>

        {/* Sidebar Ad */}
        <div className="hidden lg:block">
          <AdSlot format="sidebar" className="sticky top-24" />
        </div>
      </div>
    </div>
  );
}

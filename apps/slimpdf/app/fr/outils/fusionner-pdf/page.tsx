'use client';

import { useState, useCallback } from 'react';
import { PDFDocument } from 'pdf-lib';
import FileDropZone from '../../../components/FileDropZone';
import FileList from '../../../components/FileList';
import ProgressBar from '../../../components/ProgressBar';
import DownloadButton from '../../../components/DownloadButton';
import AdSlot from '../../../components/AdSlot';
import { formatFileSize, generateId } from '../../../utils/format';

interface FileItem {
  file: File;
  id: string;
}

export default function FusionnerPdfPage() {
  const [files, setFiles] = useState<FileItem[]>([]);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<Uint8Array | null>(null);
  const [error, setError] = useState('');

  const handleFiles = useCallback((newFiles: File[]) => {
    const pdfFiles = newFiles.filter((f) => f.type === 'application/pdf');
    if (pdfFiles.length === 0) {
      setError('Veuillez sélectionner des fichiers PDF valides.');
      return;
    }
    setFiles((prev) => [...prev, ...pdfFiles.map((f) => ({ file: f, id: generateId() }))]);
    setResult(null);
    setError('');
  }, []);

  function removeFile(id: string) {
    setFiles((prev) => prev.filter((f) => f.id !== id));
    setResult(null);
  }

  function moveUp(index: number) {
    if (index === 0) return;
    setFiles((prev) => {
      const arr = [...prev];
      [arr[index - 1], arr[index]] = [arr[index], arr[index - 1]];
      return arr;
    });
    setResult(null);
  }

  function moveDown(index: number) {
    setFiles((prev) => {
      if (index >= prev.length - 1) return prev;
      const arr = [...prev];
      [arr[index], arr[index + 1]] = [arr[index + 1], arr[index]];
      return arr;
    });
    setResult(null);
  }

  async function merge() {
    if (files.length < 2) {
      setError('Veuillez ajouter au moins 2 fichiers PDF à fusionner.');
      return;
    }

    setProcessing(true);
    setProgress(5);
    setError('');

    try {
      const mergedDoc = await PDFDocument.create();

      for (let i = 0; i < files.length; i++) {
        const arrayBuffer = await files[i].file.arrayBuffer();
        const srcDoc = await PDFDocument.load(arrayBuffer, { ignoreEncryption: true });
        const pages = await mergedDoc.copyPages(srcDoc, srcDoc.getPageIndices());
        for (const page of pages) {
          mergedDoc.addPage(page);
        }
        setProgress(10 + ((i + 1) / files.length) * 80);
      }

      const pdfBytes = await mergedDoc.save();
      setProgress(100);
      setResult(pdfBytes);
    } catch (err) {
      console.error(err);
      setError('Impossible de fusionner les PDFs. Un ou plusieurs fichiers sont peut-être corrompus ou protégés par un mot de passe.');
    } finally {
      setProcessing(false);
    }
  }

  function reset() {
    setFiles([]);
    setResult(null);
    setProgress(0);
    setError('');
  }

  const totalSize = files.reduce((sum, f) => sum + f.file.size, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Fusionner PDF', description: 'Combiner plusieurs fichiers PDF en un seul document. Réorganiser selon vos besoins.', url: 'https://slimpdf.org/fr/outils/fusionner-pdf', applicationCategory: 'UtilityApplication', operatingSystem: 'Any', inLanguage: 'fr', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } }) }} />
      <div className="max-w-3xl mx-auto text-center mb-10">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white">
          Fusionner PDF
        </h1>
        <p className="mt-3 text-lg text-gray-600 dark:text-gray-400">
          Combiner plusieurs fichiers PDF en un seul document. Réorganiser selon vos besoins.
        </p>
      </div>

      <AdSlot format="banner" className="mb-8" />

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-8">
        <div className="space-y-6">
          <FileDropZone
            accept=".pdf,application/pdf"
            multiple
            onFiles={handleFiles}
            label="Déposez vos fichiers PDF ici"
            sublabel="ou cliquez pour parcourir — ajouter plusieurs fichiers"
            icon="pdf"
          />

          {files.length > 0 && (
            <div className="card space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="font-semibold text-gray-900 dark:text-white">
                  {files.length} fichier{files.length !== 1 ? 's' : ''}{' '}
                  <span className="text-sm font-normal text-gray-500">({formatFileSize(totalSize)})</span>
                </h2>
                <button onClick={reset} className="text-sm text-red-500 hover:text-red-600 transition-colors">
                  Tout effacer
                </button>
              </div>

              <FileList
                files={files}
                onRemove={removeFile}
                onMoveUp={moveUp}
                onMoveDown={moveDown}
                showReorder
              />

              {processing && <ProgressBar progress={progress} label="Fusion des PDFs en cours..." />}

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
                    <span className="font-semibold">Fusion terminée !</span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {files.length} fichiers fusionnés en un seul PDF ({formatFileSize(result.length)})
                  </p>
                </div>
              )}

              <div className="flex flex-wrap gap-3">
                {!result && !processing && (
                  <button onClick={merge} disabled={files.length < 2} className="btn-primary">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                    </svg>
                    Fusionner {files.length} PDFs
                  </button>
                )}
                {result && (
                  <DownloadButton
                    data={result}
                    filename="fusionne.pdf"
                    size={result.length}
                    label="Télécharger le PDF fusionné"
                  />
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

'use client';

import { useState, useCallback } from 'react';
import { PDFDocument } from 'pdf-lib';
import FileDropZone from '../FileDropZone';
import FileList from '../FileList';
import ProgressBar from '../ProgressBar';
import DownloadButton from '../DownloadButton';
import { formatFileSize, generateId } from '../../utils/format';
import type { Locale } from '../../i18n/config';
import type { MergeToolTranslations } from '../../i18n/dictionaries';

interface FileItem {
  file: File;
  id: string;
}

interface Props {
  locale: Locale;
  t: MergeToolTranslations;
}

export default function MergePDF({ locale, t }: Props) {
  const [files, setFiles] = useState<FileItem[]>([]);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<Uint8Array | null>(null);
  const [error, setError] = useState('');

  const handleFiles = useCallback((newFiles: File[]) => {
    const pdfFiles = newFiles.filter((f) => f.type === 'application/pdf');
    if (pdfFiles.length === 0) {
      setError(t.errorInvalid);
      return;
    }
    setFiles((prev) => [...prev, ...pdfFiles.map((f) => ({ file: f, id: generateId() }))]);
    setResult(null);
    setError('');
  }, [t.errorInvalid]);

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
      setError(t.errorMinFiles);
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
      setError(t.errorFailed);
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
        <FileDropZone
          accept=".pdf,application/pdf"
          multiple
          onFiles={handleFiles}
          label={t.dropLabel}
          sublabel={t.dropSublabel}
          icon="pdf"
        />

        {files.length > 0 && (
          <div className="card space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-gray-900 dark:text-white">
                {files.length} {files.length !== 1 ? t.filesCount : t.file}{' '}
                <span className="text-sm font-normal text-gray-500">({formatFileSize(totalSize)})</span>
              </h2>
              <button onClick={reset} className="text-sm text-red-500 hover:text-red-600 transition-colors">
                {t.clearAll}
              </button>
            </div>

            <FileList
              files={files}
              onRemove={removeFile}
              onMoveUp={moveUp}
              onMoveDown={moveDown}
              showReorder
            />

            {processing && <ProgressBar progress={progress} label={t.merging} />}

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
                  <span className="font-semibold">{t.mergeComplete}</span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {t.mergedInfo.replace('{count}', String(files.length)).replace('{size}', formatFileSize(result.length))}
                </p>
              </div>
            )}

            <div className="flex flex-wrap gap-3">
              {!result && !processing && (
                <button onClick={merge} disabled={files.length < 2} className="btn-primary">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                  </svg>
                  {t.mergeBtn.replace('{count}', String(files.length))}
                </button>
              )}
              {result && (
                <DownloadButton
                  data={result}
                  filename="merged.pdf"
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
            mainEntity: [
              {
                '@type': 'Question',
                name: 'How do I merge multiple PDFs into one?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Simply drag and drop your PDF files onto SlimPDF, arrange them in the order you want, and click Merge. The combined PDF is created instantly in your browser and ready to download.',
                },
              },
              {
                '@type': 'Question',
                name: 'Is there a limit on how many PDFs I can merge?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'There is no fixed limit. You can add as many PDF files as you need. Since all processing happens in your browser, the only constraint is your device\'s available memory.',
                },
              },
              {
                '@type': 'Question',
                name: 'Are my files uploaded to a server?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'No. SlimPDF merges PDFs entirely in your browser using client-side JavaScript. Your files never leave your device, ensuring complete privacy and security.',
                },
              },
              {
                '@type': 'Question',
                name: 'Can I reorder pages before merging?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Yes. After adding your PDF files, you can reorder them using the up and down arrows. The final merged PDF will follow the order you set. The tool is completely free with no sign-up required.',
                },
              },
            ],
          }),
        }}
      />

      <div className="mt-10 max-w-3xl mx-auto prose prose-gray dark:prose-invert max-w-none">
        <h2>Merge PDF Files Online for Free</h2>
        <p>
          Need to combine multiple PDF documents into a single file? SlimPDF&apos;s free PDF merger lets you join any
          number of PDFs in seconds. Simply drag and drop your files, arrange them in the desired order using the
          reorder controls, and click merge. The combined document is generated instantly and ready to download.
        </p>
        <p>
          Your privacy is guaranteed because all merging happens locally in your browser. No files are ever uploaded
          to external servers. This client-side approach also means the tool works offline once loaded, and there are
          no file size limits imposed by server constraints.
        </p>
        <p>
          SlimPDF is ideal for combining reports, contracts, invoices, or any collection of PDFs into one organized
          document. No account creation, no watermarks, no hidden fees — just a fast, free, and private way to merge
          your PDF files.
        </p>
      </div>
    </div>
  );
}

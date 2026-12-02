'use client';

import { useState, useCallback, type ReactNode } from 'react';
import { fetchFile } from '@ffmpeg/util';
import { getFFmpeg, cleanupFS, resetFFmpeg } from '../utils/ffmpeg';
import { getToolUi } from '../i18n/toolUi';
import { formatFileSize } from '../utils/format';
import { captureError } from '@hustles/ui/sentry';
import FileDropZone from './FileDropZone';
import ProgressBar from './ProgressBar';
import DownloadButton from './DownloadButton';

export interface ToolTranslations {
  title: string;
  description: string;
  dropLabel: string;
  dropSublabel: string;
  privacyNote: string;
  processBtn: string;
  processing: string;
  downloadBtn: string;
  errorInvalid: string;
  errorFailed: string;
  complete: string;
  startOver: string;
}

export function getExtension(filename: string): string {
  const ext = filename.split('.').pop()?.toLowerCase();
  return ext ? `.${ext}` : '.mp4';
}

interface ProcessResult {
  data: Uint8Array;
  filename: string;
  mime?: string;
}

interface VideoToolLayoutProps {
  toolName: string;
  locale: string;
  t: ToolTranslations;
  accept?: string;
  multiple?: boolean;
  /** Render custom options between file info and process button */
  renderOptions?: () => ReactNode;
  /** Whether the process button should be enabled (default: true) */
  canProcess?: boolean;
  /** Run FFmpeg processing. Return output filename and optional mime type. */
  processFile: (ffmpeg: Awaited<ReturnType<typeof getFFmpeg>>, file: File) => Promise<ProcessResult>;
}

export default function VideoToolLayout({
  toolName,
  locale,
  t,
  accept = '.mp4,.webm,.mov,.avi,.mkv,video/*',
  multiple,
  renderOptions,
  canProcess = true,
  processFile,
}: VideoToolLayoutProps) {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<ProcessResult | null>(null);
  const [error, setError] = useState('');

  const handleFiles = useCallback((files: File[]) => {
    setFile(files[0]);
    setResult(null);
    setError('');
  }, []);

  async function process() {
    if (!file) return;
    setProcessing(true);
    setProgress(0);
    setError('');
    let ffmpeg: Awaited<ReturnType<typeof getFFmpeg>> | null = null;
    try {
      setLoading(true);
      ffmpeg = await getFFmpeg(setProgress);
      setLoading(false);
      const res = await processFile(ffmpeg, file);
      await cleanupFS(ffmpeg);
      setResult(res);
    } catch (err) {
      captureError(err, { tool: toolName });
      setError(t.errorFailed);
      // A failed exec (e.g. WASM out-of-memory abort) can leave the shared instance
      // unusable and its FS full of partial files; start fresh on the next attempt.
      if (ffmpeg) resetFFmpeg();
    } finally {
      setProcessing(false);
      setLoading(false);
    }
  }

  function startOver() {
    setFile(null);
    setResult(null);
    setError('');
    setProgress(0);
  }

  return (
    <div className="space-y-6">
      {!file && !result && (
        <FileDropZone
          accept={accept}
          onFiles={handleFiles}
          label={t.dropLabel}
          sublabel={t.dropSublabel}
          multiple={multiple}
        />
      )}

      {file && !result && !processing && !loading && (
        <div className="card space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-900 dark:text-white">{file.name}</p>
              <p className="text-sm text-gray-500">{formatFileSize(file.size)}</p>
            </div>
            <button onClick={startOver} className="text-sm text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
              {t.startOver}
            </button>
          </div>

          {renderOptions?.()}

          <button onClick={process} disabled={!canProcess} className="btn-primary w-full">
            {t.processBtn}
          </button>
        </div>
      )}

      {loading && (
        <div className="card text-center py-12">
          <div className="animate-spin w-8 h-8 border-4 border-brand-200 border-t-brand-500 rounded-full mx-auto mb-4" />
          <p className="text-gray-600 dark:text-gray-400">{getToolUi(locale).loadingEngine}</p>
        </div>
      )}

      {processing && !loading && (
        <div className="card space-y-4">
          <p className="text-center font-medium text-gray-900 dark:text-white">{t.processing}</p>
          <ProgressBar progress={progress} label={t.processing} />
        </div>
      )}

      {error && (
        <div className="card bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-800">
          <p className="text-red-600 dark:text-red-400">{error}</p>
        </div>
      )}

      {result && (
        <div className="card space-y-4">
          <div className="bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-xl p-4">
            <p className="text-green-700 dark:text-green-400 font-medium">{t.complete}</p>
            {file && (
              <p className="text-sm text-green-600 dark:text-green-500 mt-1">
                {formatFileSize(file.size)} → {formatFileSize(result.data.length)}
              </p>
            )}
          </div>
          <DownloadButton
            data={result.data}
            filename={result.filename}
            label={t.downloadBtn}
            mime={result.mime}
          />
          <button onClick={startOver} className="btn-secondary w-full">
            {t.startOver}
          </button>
        </div>
      )}

      <p className="text-xs text-center text-gray-400">{t.privacyNote}</p>
    </div>
  );
}

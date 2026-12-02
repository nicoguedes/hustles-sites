'use client';

import { useState } from 'react';
import { getFFmpeg, cleanupFS, resetFFmpeg, execOrThrow } from '../../utils/ffmpeg';
import { getToolUi } from '../../i18n/toolUi';
import { fetchFile } from '@ffmpeg/util';
import FileDropZone from '../FileDropZone';
import ProgressBar from '../ProgressBar';
import DownloadButton from '../DownloadButton';
import { formatFileSize } from '../../utils/format';
import { captureError } from '@hustles/ui/sentry';
import { type ToolTranslations, getExtension } from '../VideoToolLayout';

export default function MergeVideo({ locale, t }: { locale: string; t: ToolTranslations }) {
  const ui = getToolUi(locale);
  const [files, setFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<Uint8Array | null>(null);
  const [error, setError] = useState('');

  function handleFiles(newFiles: File[]) {
    setFiles((prev) => [...prev, ...newFiles]);
    setResult(null);
    setError('');
  }

  function removeFile(index: number) {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  }

  function moveFile(index: number, direction: -1 | 1) {
    setFiles((prev) => {
      const next = [...prev];
      const target = index + direction;
      if (target < 0 || target >= next.length) return prev;
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  }

  async function process() {
    if (files.length < 2) return;
    setProcessing(true);
    setProgress(0);
    setError('');
    let ffmpeg: Awaited<ReturnType<typeof getFFmpeg>> | null = null;
    try {
      setLoading(true);
      ffmpeg = await getFFmpeg(setProgress);
      setLoading(false);

      // Write all input files and create a concat list
      const inputNames: string[] = [];
      for (let i = 0; i < files.length; i++) {
        const name = `input${i}${getExtension(files[i].name)}`;
        inputNames.push(name);
        await ffmpeg.writeFile(name, await fetchFile(files[i]));
      }

      // Create concat file list
      const concatContent = inputNames.map((n) => `file '${n}'`).join('\n');
      await ffmpeg.writeFile('list.txt', concatContent);

      const outputName = 'output.mp4';
      await execOrThrow(ffmpeg, ['-f', 'concat', '-safe', '0', '-i', 'list.txt', '-c', 'copy', outputName]);
      const data = await ffmpeg.readFile(outputName);

      // Cleanup
      for (const name of inputNames) {
        await ffmpeg.deleteFile(name);
      }
      await ffmpeg.deleteFile('list.txt');
      await ffmpeg.deleteFile(outputName);

      await cleanupFS(ffmpeg);
      setResult(data as Uint8Array);
    } catch (err) {
      captureError(err, { tool: 'MergeVideo' });
      setError(t.errorFailed);
      if (ffmpeg) resetFFmpeg();
    } finally {
      setProcessing(false);
      setLoading(false);
    }
  }

  function startOver() {
    setFiles([]);
    setResult(null);
    setError('');
    setProgress(0);
  }

  return (
    <div className="space-y-6">
      {!result && !processing && (
        <FileDropZone
          accept=".mp4,.webm,.mov,.avi,.mkv,video/*"
          onFiles={handleFiles}
          label={t.dropLabel}
          sublabel={t.dropSublabel}
          multiple
        />
      )}

      {files.length > 0 && !result && !processing && (
        <div className="card space-y-4">
          <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {ui.filesSelected(files.length)}
          </p>
          <ul className="space-y-2">
            {files.map((f, i) => (
              <li key={i} className="flex items-center justify-between bg-gray-50 dark:bg-gray-800 rounded-xl px-4 py-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-xs font-bold text-brand-500 w-6 text-center">{i + 1}</span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{f.name}</p>
                    <p className="text-xs text-gray-500">{formatFileSize(f.size)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => moveFile(i, -1)}
                    disabled={i === 0}
                    aria-label={ui.moveUp}
                    className="p-1 text-gray-400 hover:text-gray-600 disabled:opacity-30"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" />
                    </svg>
                  </button>
                  <button
                    onClick={() => moveFile(i, 1)}
                    disabled={i === files.length - 1}
                    aria-label={ui.moveDown}
                    className="p-1 text-gray-400 hover:text-gray-600 disabled:opacity-30"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                    </svg>
                  </button>
                  <button
                    onClick={() => removeFile(i)}
                    aria-label={ui.remove}
                    className="p-1 text-red-400 hover:text-red-600"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <button
            onClick={process}
            disabled={files.length < 2}
            className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {t.processBtn}
          </button>
        </div>
      )}

      {loading && (
        <div className="card text-center py-12">
          <div className="animate-spin w-8 h-8 border-4 border-brand-200 border-t-brand-500 rounded-full mx-auto mb-4" />
          <p className="text-gray-600 dark:text-gray-400">{ui.loadingEngine}</p>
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
          </div>
          <DownloadButton
            data={result}
            filename="merged_video.mp4"
            label={t.downloadBtn}
            mime="video/mp4"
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

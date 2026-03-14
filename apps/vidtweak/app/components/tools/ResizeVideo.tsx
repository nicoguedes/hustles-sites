'use client';

import { useState } from 'react';
import { getFFmpeg } from '../../utils/ffmpeg';
import { fetchFile } from '@ffmpeg/util';
import FileDropZone from '../FileDropZone';
import ProgressBar from '../ProgressBar';
import DownloadButton from '../DownloadButton';
import { formatFileSize } from '../../utils/format';

interface ToolTranslations {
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

function getExtension(filename: string): string {
  const ext = filename.split('.').pop()?.toLowerCase();
  return ext ? `.${ext}` : '.mp4';
}

const PRESETS = [
  { label: '480p', w: 854, h: 480 },
  { label: '720p', w: 1280, h: 720 },
  { label: '1080p', w: 1920, h: 1080 },
  { label: 'Custom', w: 0, h: 0 },
];

export default function ResizeVideo({ locale, t }: { locale: string; t: ToolTranslations }) {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<Uint8Array | null>(null);
  const [error, setError] = useState('');
  const [preset, setPreset] = useState('720p');
  const [customW, setCustomW] = useState('1280');
  const [customH, setCustomH] = useState('720');

  function handleFiles(files: File[]) {
    setFile(files[0]);
    setResult(null);
    setError('');
  }

  function getScale(): string {
    if (preset === 'Custom') {
      const w = parseInt(customW) || -1;
      const h = parseInt(customH) || -1;
      return `${w}:${h}`;
    }
    const p = PRESETS.find((pr) => pr.label === preset)!;
    return `${p.w}:${p.h}`;
  }

  async function process() {
    if (!file) return;
    setProcessing(true);
    setProgress(0);
    setError('');
    try {
      setLoading(true);
      const ffmpeg = await getFFmpeg(setProgress);
      setLoading(false);
      const inputName = 'input' + getExtension(file.name);
      const outputName = 'output.mp4';
      await ffmpeg.writeFile(inputName, await fetchFile(file));
      await ffmpeg.exec(['-i', inputName, '-vf', `scale=${getScale()}`, outputName]);
      const data = await ffmpeg.readFile(outputName);
      await ffmpeg.deleteFile(inputName);
      await ffmpeg.deleteFile(outputName);
      setResult(data as Uint8Array);
    } catch (err) {
      console.error(err);
      setError(t.errorFailed);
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
          accept=".mp4,.webm,.mov,.avi,.mkv,video/*"
          onFiles={handleFiles}
          label={t.dropLabel}
          sublabel={t.dropSublabel}
        />
      )}

      {file && !result && !processing && (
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

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Resolution
            </label>
            <div className="grid grid-cols-4 gap-3">
              {PRESETS.map((p) => (
                <button
                  key={p.label}
                  onClick={() => setPreset(p.label)}
                  className={`px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    preset === p.label
                      ? 'bg-brand-500 text-white shadow-md'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {preset === 'Custom' && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Width (px)
                </label>
                <input
                  type="number"
                  value={customW}
                  onChange={(e) => setCustomW(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Height (px)
                </label>
                <input
                  type="number"
                  value={customH}
                  onChange={(e) => setCustomH(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                />
              </div>
            </div>
          )}

          <button onClick={process} className="btn-primary w-full">
            {t.processBtn}
          </button>
        </div>
      )}

      {loading && (
        <div className="card text-center py-12">
          <div className="animate-spin w-8 h-8 border-4 border-brand-200 border-t-brand-500 rounded-full mx-auto mb-4" />
          <p className="text-gray-600 dark:text-gray-400">Loading video engine...</p>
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
            filename={`resized_${file?.name || 'video.mp4'}`}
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

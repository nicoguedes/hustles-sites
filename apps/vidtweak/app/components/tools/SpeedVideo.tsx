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

const SPEED_OPTIONS = [
  { label: '0.5x', value: 0.5 },
  { label: '0.75x', value: 0.75 },
  { label: '1.25x', value: 1.25 },
  { label: '1.5x', value: 1.5 },
  { label: '2x', value: 2 },
  { label: '3x', value: 3 },
];

function buildAtempoFilters(speed: number): string[] {
  // atempo only supports 0.5-2.0 range, so we chain filters for values outside
  const filters: string[] = [];
  let remaining = speed;
  while (remaining > 2.0) {
    filters.push('atempo=2.0');
    remaining /= 2.0;
  }
  while (remaining < 0.5) {
    filters.push('atempo=0.5');
    remaining /= 0.5;
  }
  filters.push(`atempo=${remaining}`);
  return filters;
}

export default function SpeedVideo({ locale, t }: { locale: string; t: ToolTranslations }) {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<Uint8Array | null>(null);
  const [error, setError] = useState('');
  const [speed, setSpeed] = useState(2);

  function handleFiles(files: File[]) {
    setFile(files[0]);
    setResult(null);
    setError('');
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

      const ptsFactor = (1 / speed).toFixed(4);
      const atempoChain = buildAtempoFilters(speed).join(',');

      // Try with audio first
      let ret = await ffmpeg.exec([
        '-i', inputName,
        '-filter_complex',
        `[0:v]setpts=${ptsFactor}*PTS[v];[0:a]${atempoChain}[a]`,
        '-map', '[v]',
        '-map', '[a]',
        '-preset', 'ultrafast',
        outputName,
      ]);

      // Fall back to video-only if failed (e.g., no audio stream)
      if (ret !== 0) {
        ret = await ffmpeg.exec([
          '-i', inputName,
          '-vf', `setpts=${ptsFactor}*PTS`,
          '-an',
          '-preset', 'ultrafast',
          outputName,
        ]);
      }

      if (ret !== 0) throw new Error('FFmpeg failed');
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
              Speed
            </label>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
              {SPEED_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setSpeed(opt.value)}
                  className={`px-3 py-3 rounded-xl text-sm font-medium transition-all ${
                    speed === opt.value
                      ? 'bg-brand-500 text-white shadow-md'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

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
            filename={`speed_${speed}x_${file?.name || 'video.mp4'}`}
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

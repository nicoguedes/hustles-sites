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

const FPS_OPTIONS = [
  { label: '10 fps', value: 10 },
  { label: '15 fps', value: 15 },
  { label: '20 fps', value: 20 },
];

const WIDTH_OPTIONS = [
  { label: '320px', value: 320 },
  { label: '480px', value: 480 },
  { label: '640px', value: 640 },
];

export default function VideoToGif({ locale, t }: { locale: string; t: ToolTranslations }) {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<Uint8Array | null>(null);
  const [error, setError] = useState('');
  const [fps, setFps] = useState(15);
  const [width, setWidth] = useState(480);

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
      const outputName = 'output.gif';
      await ffmpeg.writeFile(inputName, await fetchFile(file));
      await ffmpeg.exec([
        '-i', inputName,
        '-vf', `fps=${fps},scale=${width}:-1:flags=lanczos`,
        outputName,
      ]);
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
              Frame Rate
            </label>
            <div className="grid grid-cols-3 gap-3">
              {FPS_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setFps(opt.value)}
                  className={`px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    fps === opt.value
                      ? 'bg-brand-500 text-white shadow-md'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Width
            </label>
            <div className="grid grid-cols-3 gap-3">
              {WIDTH_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setWidth(opt.value)}
                  className={`px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    width === opt.value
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
            <p className="text-sm text-green-600 dark:text-green-500 mt-1">
              GIF size: {formatFileSize(result.length)}
            </p>
          </div>
          <DownloadButton
            data={result}
            filename={`${file?.name?.replace(/\.[^.]+$/, '')}.gif`}
            label={t.downloadBtn}
            mime="image/gif"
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

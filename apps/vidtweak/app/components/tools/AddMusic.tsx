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

function getAudioExtension(filename: string): string {
  const ext = filename.split('.').pop()?.toLowerCase();
  return ext ? `.${ext}` : '.mp3';
}

export default function AddMusic({ locale, t }: { locale: string; t: ToolTranslations }) {
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<Uint8Array | null>(null);
  const [error, setError] = useState('');
  const [replaceAudio, setReplaceAudio] = useState(true);

  function handleVideoFiles(files: File[]) {
    setVideoFile(files[0]);
    setResult(null);
    setError('');
  }

  function handleAudioFiles(files: File[]) {
    setAudioFile(files[0]);
    setResult(null);
    setError('');
  }

  async function process() {
    if (!videoFile || !audioFile) return;
    setProcessing(true);
    setProgress(0);
    setError('');
    try {
      setLoading(true);
      const ffmpeg = await getFFmpeg(setProgress);
      setLoading(false);
      const videoName = 'input_video' + getExtension(videoFile.name);
      const audioName = 'input_audio' + getAudioExtension(audioFile.name);
      const outputName = 'output.mp4';
      await ffmpeg.writeFile(videoName, await fetchFile(videoFile));
      await ffmpeg.writeFile(audioName, await fetchFile(audioFile));

      const args = [
        '-i', videoName,
        '-i', audioName,
        '-c:v', 'copy',
        '-c:a', 'aac',
        '-shortest',
      ];

      if (replaceAudio) {
        args.push('-map', '0:v:0', '-map', '1:a:0');
      }

      args.push(outputName);

      await ffmpeg.exec(args);
      const data = await ffmpeg.readFile(outputName);
      await ffmpeg.deleteFile(videoName);
      await ffmpeg.deleteFile(audioName);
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
    setVideoFile(null);
    setAudioFile(null);
    setResult(null);
    setError('');
    setProgress(0);
  }

  const canProcess = videoFile && audioFile;

  return (
    <div className="space-y-6">
      {!result && !processing && (
        <>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              1. Video File
            </label>
            {!videoFile ? (
              <FileDropZone
                accept=".mp4,.webm,.mov,.avi,.mkv,video/*"
                onFiles={handleVideoFiles}
                label={t.dropLabel}
                sublabel="MP4, WebM, MOV, AVI, MKV"
              />
            ) : (
              <div className="card flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">{videoFile.name}</p>
                  <p className="text-sm text-gray-500">{formatFileSize(videoFile.size)}</p>
                </div>
                <button
                  onClick={() => setVideoFile(null)}
                  className="text-sm text-red-500 hover:text-red-700"
                >
                  Remove
                </button>
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              2. Audio File
            </label>
            {!audioFile ? (
              <FileDropZone
                accept=".mp3,.wav,.ogg,.aac,audio/*"
                onFiles={handleAudioFiles}
                label="Drop audio file here"
                sublabel="MP3, WAV, OGG, AAC"
              />
            ) : (
              <div className="card flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">{audioFile.name}</p>
                  <p className="text-sm text-gray-500">{formatFileSize(audioFile.size)}</p>
                </div>
                <button
                  onClick={() => setAudioFile(null)}
                  className="text-sm text-red-500 hover:text-red-700"
                >
                  Remove
                </button>
              </div>
            )}
          </div>

          <div className="card">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={replaceAudio}
                onChange={(e) => setReplaceAudio(e.target.checked)}
                className="w-5 h-5 rounded border-gray-300 text-brand-500 focus:ring-brand-500"
              />
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Replace original audio</p>
                <p className="text-xs text-gray-500">If unchecked, both audio tracks will be mixed</p>
              </div>
            </label>
          </div>

          {canProcess && (
            <button onClick={process} className="btn-primary w-full">
              {t.processBtn}
            </button>
          )}
        </>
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
            filename={`with_audio_${videoFile?.name || 'video.mp4'}`}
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

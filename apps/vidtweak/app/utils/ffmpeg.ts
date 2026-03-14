'use client';

import { FFmpeg } from '@ffmpeg/ffmpeg';
import { toBlobURL } from '@ffmpeg/util';

let ffmpeg: FFmpeg | null = null;
let loaded = false;

function hasSharedArrayBuffer(): boolean {
  try {
    return typeof SharedArrayBuffer !== 'undefined';
  } catch {
    return false;
  }
}

export async function getFFmpeg(onProgress?: (p: number) => void): Promise<FFmpeg> {
  if (ffmpeg && loaded) return ffmpeg;

  ffmpeg = new FFmpeg();

  if (onProgress) {
    ffmpeg.on('progress', ({ progress }) => {
      onProgress(Math.round(progress * 100));
    });
  }

  ffmpeg.on('log', ({ message }) => {
    console.log('[ffmpeg]', message);
  });

  const useMT = hasSharedArrayBuffer();
  const baseURL = useMT
    ? 'https://unpkg.com/@ffmpeg/core-mt@0.12.6/dist/esm'
    : 'https://unpkg.com/@ffmpeg/core@0.12.6/dist/esm';

  const loadConfig: Parameters<FFmpeg['load']>[0] = {
    coreURL: await toBlobURL(`${baseURL}/ffmpeg-core.js`, 'text/javascript'),
    wasmURL: await toBlobURL(`${baseURL}/ffmpeg-core.wasm`, 'application/wasm'),
  };

  if (useMT) {
    loadConfig.workerURL = await toBlobURL(`${baseURL}/ffmpeg-core.worker.js`, 'text/javascript');
  }

  await ffmpeg.load(loadConfig);

  loaded = true;
  return ffmpeg;
}

export function resetFFmpeg() {
  loaded = false;
  ffmpeg = null;
}

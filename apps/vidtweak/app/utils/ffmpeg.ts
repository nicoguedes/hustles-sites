'use client';

import { FFmpeg } from '@ffmpeg/ffmpeg';
import { toBlobURL } from '@ffmpeg/util';

let ffmpeg: FFmpeg | null = null;
let loaded = false;
let loading: Promise<FFmpeg> | null = null;

export async function getFFmpeg(onProgress?: (p: number) => void): Promise<FFmpeg> {
  if (ffmpeg && loaded) {
    // Re-attach progress listener for each new operation
    if (onProgress) {
      ffmpeg.on('progress', ({ progress }) => {
        onProgress(Math.min(99, Math.round(progress * 100)));
      });
    }
    return ffmpeg;
  }

  // Prevent multiple concurrent loads
  if (loading) return loading;

  loading = (async () => {
    ffmpeg = new FFmpeg();

    if (onProgress) {
      ffmpeg.on('progress', ({ progress }) => {
        onProgress(Math.min(99, Math.round(progress * 100)));
      });
    }

    ffmpeg.on('log', ({ message }) => {
      console.log('[ffmpeg]', message);
    });

    // Always use single-threaded core — most compatible across browsers,
    // doesn't require SharedArrayBuffer/COOP/COEP headers
    const baseURL = 'https://unpkg.com/@ffmpeg/core@0.12.6/dist/umd';

    await ffmpeg.load({
      coreURL: await toBlobURL(`${baseURL}/ffmpeg-core.js`, 'text/javascript'),
      wasmURL: await toBlobURL(`${baseURL}/ffmpeg-core.wasm`, 'application/wasm'),
    });

    loaded = true;
    loading = null;
    return ffmpeg;
  })();

  return loading;
}

export function resetFFmpeg() {
  loaded = false;
  loading = null;
  ffmpeg = null;
}

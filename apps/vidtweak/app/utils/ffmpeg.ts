'use client';

import { FFmpeg } from '@ffmpeg/ffmpeg';
import { toBlobURL } from '@ffmpeg/util';

let ffmpeg: FFmpeg | null = null;
let loading: Promise<FFmpeg> | null = null;

// Only one progress callback is active at a time. FFmpeg.on() *adds* a listener, so
// registering a new one per operation would accumulate listeners (and keep calling
// setState on unmounted tool components). Instead we register a single listener once
// and swap the target callback.
let currentProgress: ((p: number) => void) | null = null;

function handleProgress({ progress }: { progress: number }) {
  if (!currentProgress || !Number.isFinite(progress)) return;
  currentProgress(Math.max(0, Math.min(99, Math.round(progress * 100))));
}

export async function getFFmpeg(onProgress?: (p: number) => void): Promise<FFmpeg> {
  currentProgress = onProgress ?? null;

  if (ffmpeg && ffmpeg.loaded) return ffmpeg;

  // Prevent multiple concurrent loads
  if (loading) return loading;

  loading = (async () => {
    const instance = new FFmpeg();
    instance.on('progress', handleProgress);

    // Single-threaded core — most compatible across browsers (incl. Safari/iOS) and
    // doesn't require SharedArrayBuffer / cross-origin isolation.
    const baseURL = 'https://unpkg.com/@ffmpeg/core@0.12.6/dist/umd';

    await instance.load({
      coreURL: await toBlobURL(`${baseURL}/ffmpeg-core.js`, 'text/javascript'),
      wasmURL: await toBlobURL(`${baseURL}/ffmpeg-core.wasm`, 'application/wasm'),
    });

    ffmpeg = instance;
    return instance;
  })();

  try {
    return await loading;
  } finally {
    // Clear the in-flight promise whether it resolved or rejected, so a failed load
    // (network hiccup, CDN blocked) can be retried instead of failing forever.
    loading = null;
  }
}

/**
 * Remove every regular file from FFmpeg's in-memory FS. The FFmpeg instance is reused
 * across operations, so leftovers (input copies, partial outputs after a failed exec)
 * would otherwise pin hundreds of MB of WASM memory and — because ffmpeg won't
 * overwrite an existing output without `-y` — make every subsequent run fail.
 */
export async function cleanupFS(instance: FFmpeg): Promise<void> {
  try {
    const entries = await instance.listDir('/');
    for (const entry of entries) {
      if (!entry.isDir) {
        try {
          await instance.deleteFile(entry.name);
        } catch {
          // ignore
        }
      }
    }
  } catch {
    // ignore
  }
}

/** Build an output filename: `<prefix><basename><ext>` (replaces the input extension). */
export function outputFilename(inputName: string, prefix: string, ext: string): string {
  const base = inputName.replace(/\.[^.]+$/, '') || 'video';
  return `${prefix}${base}${ext}`;
}

export function resetFFmpeg() {
  ffmpeg?.terminate();
  loading = null;
  ffmpeg = null;
}

/** Run an ffmpeg command and throw if it exits with a non-zero code. */
export async function execOrThrow(instance: FFmpeg, args: string[]): Promise<void> {
  const ret = await instance.exec(args);
  if (ret !== 0) throw new Error(`FFmpeg exited with code ${ret}: ${args.join(' ')}`);
}

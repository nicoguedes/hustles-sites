'use client';

import { useState } from 'react';
import { fetchFile } from '@ffmpeg/util';
import VideoToolLayout, { type ToolTranslations, getExtension } from '../VideoToolLayout';
import { execOrThrow, outputFilename } from '../../utils/ffmpeg';
import { getToolUi } from '../../i18n/toolUi';

/**
 * Accepts "45", "1:30", "1:02:03" (and decimals like "12.5" / "12,5") and returns
 * seconds as a string FFmpeg understands. Invalid input falls back to 0.
 */
function parseTime(val: string): string {
  const parts = val.trim().replace(',', '.').split(':').map(Number);
  if (parts.length > 3 || parts.some((n) => !Number.isFinite(n) || n < 0)) return '0';
  const seconds = parts.reduce((acc, n) => acc * 60 + n, 0);
  return String(Math.round(seconds * 1000) / 1000);
}

export default function TrimVideo({ locale, t }: { locale: string; t: ToolTranslations }) {
  const ui = getToolUi(locale);
  const [startTime, setStartTime] = useState('0:00');
  const [endTime, setEndTime] = useState('0:30');

  return (
    <VideoToolLayout
      locale={locale}
      toolName="TrimVideo"
      t={t}
      renderOptions={() => (
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {ui.startTime}
            </label>
            <input
              type="text"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              placeholder="0:00"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {ui.endTime}
            </label>
            <input
              type="text"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
              placeholder="0:30"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent"
            />
          </div>
        </div>
      )}
      processFile={async (ffmpeg, file) => {
        const input = 'input' + getExtension(file.name);
        const output = 'output.mp4';
        await ffmpeg.writeFile(input, await fetchFile(file));
        const range = ['-ss', parseTime(startTime), '-to', parseTime(endTime), '-i', input];
        // Fast path: stream copy. Falls back to re-encoding when the source codecs can't
        // be muxed into MP4 as-is (e.g. VP8/Vorbis WebM).
        const ret = await ffmpeg.exec([...range, '-c', 'copy', output]);
        if (ret !== 0) {
          await ffmpeg.deleteFile(output).catch(() => {});
          await execOrThrow(ffmpeg, ['-y', ...range, '-c:v', 'libx264', '-preset', 'ultrafast', '-c:a', 'aac', output]);
        }
        const data = await ffmpeg.readFile(output);
        await ffmpeg.deleteFile(input);
        await ffmpeg.deleteFile(output);
        return { data: data as Uint8Array, filename: outputFilename(file.name, 'trimmed_', '.mp4'), mime: 'video/mp4' };
      }}
    />
  );
}

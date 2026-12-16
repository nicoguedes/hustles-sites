'use client';

import { useState } from 'react';
import { fetchFile } from '@ffmpeg/util';
import VideoToolLayout, { type ToolTranslations, getExtension } from '../VideoToolLayout';
import { execOrThrow, outputFilename } from '../../utils/ffmpeg';
import { getToolUi } from '../../i18n/toolUi';

export default function CropVideo({ locale, t }: { locale: string; t: ToolTranslations }) {
  const ui = getToolUi(locale);
  const [cropW, setCropW] = useState('640');
  const [cropH, setCropH] = useState('480');
  const [cropX, setCropX] = useState('0');
  const [cropY, setCropY] = useState('0');

  return (
    <VideoToolLayout
      locale={locale}
      toolName="CropVideo"
      t={t}
      renderOptions={() => (
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {ui.widthPx}
            </label>
            <input
              type="number"
              value={cropW}
              onChange={(e) => setCropW(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {ui.heightPx}
            </label>
            <input
              type="number"
              value={cropH}
              onChange={(e) => setCropH(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {ui.xOffset}
            </label>
            <input
              type="number"
              value={cropX}
              onChange={(e) => setCropX(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {ui.yOffset}
            </label>
            <input
              type="number"
              value={cropY}
              onChange={(e) => setCropY(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent"
            />
          </div>
        </div>
      )}
      processFile={async (ffmpeg, file) => {
        const input = 'input' + getExtension(file.name);
        const output = 'output.mp4';
        await ffmpeg.writeFile(input, await fetchFile(file));
        // libx264 needs even dimensions: round the crop box down to even values and
        // never exceed the source frame (otherwise FFmpeg fails on odd sizes / oversized boxes).
        const int = (v: string, min: number) => Math.max(min, Math.floor(Number(v)) || 0);
        const w = int(cropW, 2);
        const h = int(cropH, 2);
        const x = int(cropX, 0);
        const y = int(cropY, 0);
        await execOrThrow(ffmpeg, [
          '-i', input,
          '-vf', `crop=trunc(min(${w}\\,iw)/2)*2:trunc(min(${h}\\,ih)/2)*2:${x}:${y}`,
          output,
        ]);
        const data = await ffmpeg.readFile(output);
        await ffmpeg.deleteFile(input);
        await ffmpeg.deleteFile(output);
        return { data: data as Uint8Array, filename: outputFilename(file.name, 'cropped_', '.mp4'), mime: 'video/mp4' };
      }}
    />
  );
}

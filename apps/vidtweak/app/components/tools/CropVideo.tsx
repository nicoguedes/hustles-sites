'use client';

import { useState } from 'react';
import { fetchFile } from '@ffmpeg/util';
import VideoToolLayout, { type ToolTranslations, getExtension } from '../VideoToolLayout';

export default function CropVideo({ locale, t }: { locale: string; t: ToolTranslations }) {
  const [cropW, setCropW] = useState('640');
  const [cropH, setCropH] = useState('480');
  const [cropX, setCropX] = useState('0');
  const [cropY, setCropY] = useState('0');

  return (
    <VideoToolLayout
      toolName="CropVideo"
      t={t}
      renderOptions={() => (
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Width (px)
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
              Height (px)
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
              X Offset (px)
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
              Y Offset (px)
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
        await ffmpeg.exec([
          '-i', input,
          '-vf', `crop=${cropW}:${cropH}:${cropX}:${cropY}`,
          output,
        ]);
        const data = await ffmpeg.readFile(output);
        await ffmpeg.deleteFile(input);
        await ffmpeg.deleteFile(output);
        return { data: data as Uint8Array, filename: `cropped_${file.name}`, mime: 'video/mp4' };
      }}
    />
  );
}

'use client';

import { useState } from 'react';
import { fetchFile } from '@ffmpeg/util';
import VideoToolLayout, { type ToolTranslations, getExtension } from '../VideoToolLayout';
import { execOrThrow, outputFilename } from '../../utils/ffmpeg';
import { getToolUi } from '../../i18n/toolUi';

const QUALITY_OPTIONS = [
  { key: 'qualitySmall', value: '35' },
  { key: 'qualityBalanced', value: '28' },
  { key: 'qualityHigh', value: '23' },
] as const;

export default function CompressVideo({ locale, t }: { locale: string; t: ToolTranslations }) {
  const ui = getToolUi(locale);
  const [quality, setQuality] = useState('28');

  return (
    <VideoToolLayout
      locale={locale}
      toolName="CompressVideo"
      t={t}
      renderOptions={() => (
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            {ui.quality}
          </label>
          <div className="grid grid-cols-3 gap-3">
            {QUALITY_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setQuality(opt.value)}
                className={`px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  quality === opt.value
                    ? 'bg-brand-500 text-white shadow-md'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                {ui[opt.key]}
              </button>
            ))}
          </div>
        </div>
      )}
      processFile={async (ffmpeg, file) => {
        const input = 'input' + getExtension(file.name);
        const output = 'output.mp4';
        await ffmpeg.writeFile(input, await fetchFile(file));
        await execOrThrow(ffmpeg, [
          '-i', input,
          '-c:v', 'libx264',
          '-crf', quality,
          '-preset', 'ultrafast',
          '-c:a', 'aac',
          '-b:a', '128k',
          output,
        ]);
        const data = await ffmpeg.readFile(output);
        await ffmpeg.deleteFile(input);
        await ffmpeg.deleteFile(output);
        return { data: data as Uint8Array, filename: outputFilename(file.name, 'compressed_', '.mp4'), mime: 'video/mp4' };
      }}
    />
  );
}

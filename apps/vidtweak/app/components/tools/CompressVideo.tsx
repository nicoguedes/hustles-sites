'use client';

import { useState } from 'react';
import { fetchFile } from '@ffmpeg/util';
import VideoToolLayout, { type ToolTranslations, getExtension } from '../VideoToolLayout';

const QUALITY_OPTIONS = [
  { label: 'Small File', value: '35' },
  { label: 'Balanced', value: '28' },
  { label: 'High Quality', value: '23' },
];

export default function CompressVideo({ locale, t }: { locale: string; t: ToolTranslations }) {
  const [quality, setQuality] = useState('28');

  return (
    <VideoToolLayout
      toolName="CompressVideo"
      t={t}
      renderOptions={() => (
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Quality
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
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      )}
      processFile={async (ffmpeg, file) => {
        const input = 'input' + getExtension(file.name);
        const output = 'output.mp4';
        await ffmpeg.writeFile(input, await fetchFile(file));
        const ret = await ffmpeg.exec([
          '-i', input,
          '-c:v', 'libx264',
          '-crf', quality,
          '-preset', 'ultrafast',
          '-c:a', 'aac',
          '-b:a', '128k',
          output,
        ]);
        if (ret !== 0) throw new Error('FFmpeg exited with code ' + ret);
        const data = await ffmpeg.readFile(output);
        await ffmpeg.deleteFile(input);
        await ffmpeg.deleteFile(output);
        return { data: data as Uint8Array, filename: `compressed_${file.name}`, mime: 'video/mp4' };
      }}
    />
  );
}

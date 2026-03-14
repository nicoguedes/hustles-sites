'use client';

import { useState } from 'react';
import { fetchFile } from '@ffmpeg/util';
import VideoToolLayout, { type ToolTranslations, getExtension } from '../VideoToolLayout';

const ROTATION_OPTIONS = [
  { label: '90\u00b0 CW', value: 'transpose=1' },
  { label: '180\u00b0', value: 'transpose=1,transpose=1' },
  { label: '90\u00b0 CCW', value: 'transpose=2' },
  { label: 'Flip H', value: 'hflip' },
  { label: 'Flip V', value: 'vflip' },
];

export default function RotateVideo({ locale, t }: { locale: string; t: ToolTranslations }) {
  const [rotation, setRotation] = useState('transpose=1');

  return (
    <VideoToolLayout
      toolName="RotateVideo"
      t={t}
      renderOptions={() => (
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Rotation
          </label>
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
            {ROTATION_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setRotation(opt.value)}
                className={`px-3 py-3 rounded-xl text-sm font-medium transition-all ${
                  rotation === opt.value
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
        await ffmpeg.exec(['-i', input, '-vf', rotation, output]);
        const data = await ffmpeg.readFile(output);
        await ffmpeg.deleteFile(input);
        await ffmpeg.deleteFile(output);
        return { data: data as Uint8Array, filename: `rotated_${file.name}`, mime: 'video/mp4' };
      }}
    />
  );
}

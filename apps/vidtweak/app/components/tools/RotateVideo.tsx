'use client';

import { useState } from 'react';
import { fetchFile } from '@ffmpeg/util';
import VideoToolLayout, { type ToolTranslations, getExtension } from '../VideoToolLayout';
import { execOrThrow, outputFilename } from '../../utils/ffmpeg';
import { getToolUi } from '../../i18n/toolUi';

const ROTATION_OPTIONS = [
  { key: 'rotateCw', value: 'transpose=1' },
  { key: null, value: 'transpose=1,transpose=1' },
  { key: 'rotateCcw', value: 'transpose=2' },
  { key: 'flipH', value: 'hflip' },
  { key: 'flipV', value: 'vflip' },
] as const;

export default function RotateVideo({ locale, t }: { locale: string; t: ToolTranslations }) {
  const ui = getToolUi(locale);
  const [rotation, setRotation] = useState('transpose=1');

  return (
    <VideoToolLayout
      locale={locale}
      toolName="RotateVideo"
      t={t}
      renderOptions={() => (
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            {ui.rotation}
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
                {opt.key ? ui[opt.key] : '180\u00b0'}
              </button>
            ))}
          </div>
        </div>
      )}
      processFile={async (ffmpeg, file) => {
        const input = 'input' + getExtension(file.name);
        const output = 'output.mp4';
        await ffmpeg.writeFile(input, await fetchFile(file));
        await execOrThrow(ffmpeg, ['-i', input, '-vf', rotation, output]);
        const data = await ffmpeg.readFile(output);
        await ffmpeg.deleteFile(input);
        await ffmpeg.deleteFile(output);
        return { data: data as Uint8Array, filename: outputFilename(file.name, 'rotated_', '.mp4'), mime: 'video/mp4' };
      }}
    />
  );
}

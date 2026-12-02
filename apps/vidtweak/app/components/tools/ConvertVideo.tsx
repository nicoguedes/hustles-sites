'use client';

import { useState } from 'react';
import { fetchFile } from '@ffmpeg/util';
import VideoToolLayout, { type ToolTranslations, getExtension } from '../VideoToolLayout';
import { execOrThrow } from '../../utils/ffmpeg';
import { getToolUi } from '../../i18n/toolUi';

const FORMATS = [
  { label: 'MP4', value: 'mp4', mime: 'video/mp4' },
  { label: 'WebM', value: 'webm', mime: 'video/webm' },
  { label: 'MOV', value: 'mov', mime: 'video/quicktime' },
  { label: 'AVI', value: 'avi', mime: 'video/x-msvideo' },
];

export default function ConvertVideo({ locale, t }: { locale: string; t: ToolTranslations }) {
  const ui = getToolUi(locale);
  const [format, setFormat] = useState('mp4');

  return (
    <VideoToolLayout
      locale={locale}
      toolName="ConvertVideo"
      t={t}
      renderOptions={() => (
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            {ui.outputFormat}
          </label>
          <div className="grid grid-cols-4 gap-3">
            {FORMATS.map((fmt) => (
              <button
                key={fmt.value}
                onClick={() => setFormat(fmt.value)}
                className={`px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  format === fmt.value
                    ? 'bg-brand-500 text-white shadow-md'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                {fmt.label}
              </button>
            ))}
          </div>
        </div>
      )}
      processFile={async (ffmpeg, file) => {
        const input = 'input' + getExtension(file.name);
        const output = `output.${format}`;
        await ffmpeg.writeFile(input, await fetchFile(file));
        await execOrThrow(ffmpeg, ['-i', input, output]);
        const data = await ffmpeg.readFile(output);
        await ffmpeg.deleteFile(input);
        await ffmpeg.deleteFile(output);
        const selectedFormat = FORMATS.find((f) => f.value === format) || FORMATS[0];
        return {
          data: data as Uint8Array,
          filename: `converted_${file.name.replace(/\.[^.]+$/, '')}.${format}`,
          mime: selectedFormat.mime,
        };
      }}
    />
  );
}

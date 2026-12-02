'use client';

import { useState } from 'react';
import { fetchFile } from '@ffmpeg/util';
import VideoToolLayout, { type ToolTranslations, getExtension } from '../VideoToolLayout';
import { execOrThrow } from '../../utils/ffmpeg';
import { getToolUi } from '../../i18n/toolUi';

const BITRATE_OPTIONS = [
  { label: '128 kbps', value: '128k' },
  { label: '192 kbps', value: '192k' },
  { label: '256 kbps', value: '256k' },
  { label: '320 kbps', value: '320k' },
];

export default function VideoToMp3({ locale, t }: { locale: string; t: ToolTranslations }) {
  const ui = getToolUi(locale);
  const [bitrate, setBitrate] = useState('192k');

  return (
    <VideoToolLayout
      locale={locale}
      toolName="VideoToMp3"
      t={t}
      renderOptions={() => (
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            {ui.audioQuality}
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {BITRATE_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setBitrate(opt.value)}
                className={`px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  bitrate === opt.value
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
        const output = 'output.mp3';
        await ffmpeg.writeFile(input, await fetchFile(file));
        await execOrThrow(ffmpeg, [
          '-i', input,
          '-vn',
          '-acodec', 'libmp3lame',
          '-b:a', bitrate,
          output,
        ]);
        const data = await ffmpeg.readFile(output);
        await ffmpeg.deleteFile(input);
        await ffmpeg.deleteFile(output);
        return {
          data: data as Uint8Array,
          filename: `${file.name.replace(/\.[^.]+$/, '')}.mp3`,
          mime: 'audio/mpeg',
        };
      }}
    />
  );
}

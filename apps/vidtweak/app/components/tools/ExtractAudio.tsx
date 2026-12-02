'use client';

import { useState } from 'react';
import { fetchFile } from '@ffmpeg/util';
import VideoToolLayout, { type ToolTranslations, getExtension } from '../VideoToolLayout';
import { execOrThrow } from '../../utils/ffmpeg';
import { getToolUi } from '../../i18n/toolUi';

const FORMAT_OPTIONS = [
  { label: 'MP3', value: 'mp3', mime: 'audio/mpeg', codec: 'libmp3lame', args: ['-q:a', '2'] },
  { label: 'WAV', value: 'wav', mime: 'audio/wav', codec: 'pcm_s16le', args: [] },
  { label: 'AAC', value: 'aac', mime: 'audio/aac', codec: 'aac', args: ['-b:a', '192k'] },
];

export default function ExtractAudio({ locale, t }: { locale: string; t: ToolTranslations }) {
  const ui = getToolUi(locale);
  const [format, setFormat] = useState('mp3');

  return (
    <VideoToolLayout
      locale={locale}
      toolName="ExtractAudio"
      t={t}
      renderOptions={() => (
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            {ui.audioFormat}
          </label>
          <div className="grid grid-cols-3 gap-3">
            {FORMAT_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setFormat(opt.value)}
                className={`px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  format === opt.value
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
        const selected = FORMAT_OPTIONS.find((f) => f.value === format)!;
        const output = `output.${selected.value}`;
        await ffmpeg.writeFile(input, await fetchFile(file));
        await execOrThrow(ffmpeg, [
          '-i', input,
          '-vn',
          '-acodec', selected.codec,
          ...selected.args,
          output,
        ]);
        const data = await ffmpeg.readFile(output);
        await ffmpeg.deleteFile(input);
        await ffmpeg.deleteFile(output);
        return {
          data: data as Uint8Array,
          filename: `${file.name.replace(/\.[^.]+$/, '')}.${format}`,
          mime: selected.mime,
        };
      }}
    />
  );
}

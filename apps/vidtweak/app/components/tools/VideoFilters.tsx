'use client';

import { useState } from 'react';
import { fetchFile } from '@ffmpeg/util';
import VideoToolLayout, { type ToolTranslations, getExtension } from '../VideoToolLayout';
import { execOrThrow, outputFilename } from '../../utils/ffmpeg';
import { getToolUi } from '../../i18n/toolUi';

const FILTERS = [
  { key: 'grayscale', value: 'colorchannelmixer=.3:.4:.3:0:.3:.4:.3:0:.3:.4:.3', icon: '\u25d0' },
  { key: 'sepia', value: 'colorchannelmixer=.393:.769:.189:0:.349:.686:.168:0:.272:.534:.131', icon: '\u25d1' },
  { key: 'blur', value: 'boxblur=5:1', icon: '\u25cc' },
  { key: 'sharpen', value: 'unsharp=5:5:1.5:5:5:0.0', icon: '\u25c8' },
  { key: 'brighter', value: 'eq=brightness=0.1', icon: '\u2600' },
  { key: 'darker', value: 'eq=brightness=-0.1', icon: '\u2601' },
  { key: 'highContrast', value: 'eq=contrast=1.5', icon: '\u25e7' },
  { key: 'lowContrast', value: 'eq=contrast=0.7', icon: '\u25e8' },
  { key: 'vintage', value: 'curves=vintage', icon: '\u25c9' },
  { key: 'negative', value: 'negate', icon: '\u25c6' },
  { key: 'mirror', value: 'hflip', icon: '\u27f7' },
  { key: 'vignette', value: 'vignette', icon: '\u25ce' },
];

export default function VideoFilters({ locale, t }: { locale: string; t: ToolTranslations }) {
  const ui = getToolUi(locale);
  const [filter, setFilter] = useState(FILTERS[0].value);

  return (
    <VideoToolLayout
      locale={locale}
      toolName="VideoFilters"
      t={t}
      renderOptions={() => (
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            {ui.filter}
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {FILTERS.map((f) => (
              <button
                key={f.value}
                onClick={() => setFilter(f.value)}
                className={`px-3 py-3 rounded-xl text-sm font-medium transition-all flex items-center gap-2 ${
                  filter === f.value
                    ? 'bg-brand-500 text-white shadow-md'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                <span className="text-lg">{f.icon}</span>
                {ui.filters[f.key] ?? f.key}
              </button>
            ))}
          </div>
        </div>
      )}
      processFile={async (ffmpeg, file) => {
        const input = 'input' + getExtension(file.name);
        const output = 'output.mp4';
        await ffmpeg.writeFile(input, await fetchFile(file));
        await execOrThrow(ffmpeg, ['-i', input, '-vf', filter, '-c:a', 'copy', output]);
        const data = await ffmpeg.readFile(output);
        await ffmpeg.deleteFile(input);
        await ffmpeg.deleteFile(output);
        return { data: data as Uint8Array, filename: outputFilename(file.name, 'filtered_', '.mp4'), mime: 'video/mp4' };
      }}
    />
  );
}

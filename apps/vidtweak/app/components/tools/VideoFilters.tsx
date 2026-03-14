'use client';

import { useState } from 'react';
import { fetchFile } from '@ffmpeg/util';
import VideoToolLayout, { type ToolTranslations, getExtension } from '../VideoToolLayout';

const FILTERS = [
  { label: 'Grayscale', value: 'colorchannelmixer=.3:.4:.3:0:.3:.4:.3:0:.3:.4:.3', icon: '\u25d0' },
  { label: 'Sepia', value: 'colorchannelmixer=.393:.769:.189:0:.349:.686:.168:0:.272:.534:.131', icon: '\u25d1' },
  { label: 'Blur', value: 'boxblur=5:1', icon: '\u25cc' },
  { label: 'Sharpen', value: 'unsharp=5:5:1.5:5:5:0.0', icon: '\u25c8' },
  { label: 'Bright +20%', value: 'eq=brightness=0.1', icon: '\u2600' },
  { label: 'Bright -20%', value: 'eq=brightness=-0.1', icon: '\u2601' },
  { label: 'High Contrast', value: 'eq=contrast=1.5', icon: '\u25e7' },
  { label: 'Low Contrast', value: 'eq=contrast=0.7', icon: '\u25e8' },
  { label: 'Vintage', value: 'curves=vintage', icon: '\u25c9' },
  { label: 'Negative', value: 'negate', icon: '\u25c6' },
  { label: 'Mirror', value: 'hflip', icon: '\u27f7' },
  { label: 'Vignette', value: 'vignette', icon: '\u25ce' },
];

export default function VideoFilters({ locale, t }: { locale: string; t: ToolTranslations }) {
  const [filter, setFilter] = useState(FILTERS[0].value);

  return (
    <VideoToolLayout
      toolName="VideoFilters"
      t={t}
      renderOptions={() => (
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Filter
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
                {f.label}
              </button>
            ))}
          </div>
        </div>
      )}
      processFile={async (ffmpeg, file) => {
        const input = 'input' + getExtension(file.name);
        const output = 'output.mp4';
        await ffmpeg.writeFile(input, await fetchFile(file));
        await ffmpeg.exec(['-i', input, '-vf', filter, '-c:a', 'copy', output]);
        const data = await ffmpeg.readFile(output);
        await ffmpeg.deleteFile(input);
        await ffmpeg.deleteFile(output);
        return { data: data as Uint8Array, filename: `filtered_${file.name}`, mime: 'video/mp4' };
      }}
    />
  );
}

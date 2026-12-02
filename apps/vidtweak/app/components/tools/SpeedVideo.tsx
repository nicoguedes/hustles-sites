'use client';

import { useState } from 'react';
import { fetchFile } from '@ffmpeg/util';
import VideoToolLayout, { type ToolTranslations, getExtension } from '../VideoToolLayout';
import { execOrThrow, outputFilename } from '../../utils/ffmpeg';
import { getToolUi } from '../../i18n/toolUi';

const SPEED_OPTIONS = [
  { label: '0.5x', value: 0.5 },
  { label: '0.75x', value: 0.75 },
  { label: '1.25x', value: 1.25 },
  { label: '1.5x', value: 1.5 },
  { label: '2x', value: 2 },
  { label: '3x', value: 3 },
];

function buildAtempoFilters(speed: number): string[] {
  // atempo only supports 0.5-2.0 range, so we chain filters for values outside
  const filters: string[] = [];
  let remaining = speed;
  while (remaining > 2.0) {
    filters.push('atempo=2.0');
    remaining /= 2.0;
  }
  while (remaining < 0.5) {
    filters.push('atempo=0.5');
    remaining /= 0.5;
  }
  filters.push(`atempo=${remaining}`);
  return filters;
}

export default function SpeedVideo({ locale, t }: { locale: string; t: ToolTranslations }) {
  const ui = getToolUi(locale);
  const [speed, setSpeed] = useState(2);

  return (
    <VideoToolLayout
      locale={locale}
      toolName="SpeedVideo"
      t={t}
      renderOptions={() => (
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            {ui.speed}
          </label>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
            {SPEED_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setSpeed(opt.value)}
                className={`px-3 py-3 rounded-xl text-sm font-medium transition-all ${
                  speed === opt.value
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

        const ptsFactor = (1 / speed).toFixed(4);
        const atempoChain = buildAtempoFilters(speed).join(',');

        // Try with audio first
        let ret = await ffmpeg.exec([
          '-i', input,
          '-filter_complex',
          `[0:v]setpts=${ptsFactor}*PTS[v];[0:a]${atempoChain}[a]`,
          '-map', '[v]',
          '-map', '[a]',
          '-preset', 'ultrafast',
          output,
        ]);

        // Fall back to video-only if failed (e.g., no audio stream)
        if (ret !== 0) {
          await ffmpeg.deleteFile(output).catch(() => {});
          ret = await ffmpeg.exec([
            '-y',
            '-i', input,
            '-vf', `setpts=${ptsFactor}*PTS`,
            '-an',
            '-preset', 'ultrafast',
            output,
          ]);
        }

        if (ret !== 0) throw new Error('FFmpeg failed');
        const data = await ffmpeg.readFile(output);
        await ffmpeg.deleteFile(input);
        await ffmpeg.deleteFile(output);
        return { data: data as Uint8Array, filename: outputFilename(file.name, `speed_${speed}x_`, '.mp4'), mime: 'video/mp4' };
      }}
    />
  );
}

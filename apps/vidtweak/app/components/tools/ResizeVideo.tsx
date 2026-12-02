'use client';

import { useState } from 'react';
import { fetchFile } from '@ffmpeg/util';
import VideoToolLayout, { type ToolTranslations, getExtension } from '../VideoToolLayout';
import { execOrThrow, outputFilename } from '../../utils/ffmpeg';
import { getToolUi } from '../../i18n/toolUi';

const PRESETS = [
  { label: '480p', w: 854, h: 480 },
  { label: '720p', w: 1280, h: 720 },
  { label: '1080p', w: 1920, h: 1080 },
  { label: 'Custom', w: 0, h: 0 },
];

export default function ResizeVideo({ locale, t }: { locale: string; t: ToolTranslations }) {
  const ui = getToolUi(locale);
  const [preset, setPreset] = useState('720p');
  const [customW, setCustomW] = useState('1280');
  const [customH, setCustomH] = useState('720');

  function getScale(): string {
    // libx264 needs even dimensions, so round to even values (-2 = keep aspect, even).
    if (preset === 'Custom') {
      const even = (v: string) => {
        const n = parseInt(v);
        return n > 0 ? Math.max(2, Math.round(n / 2) * 2) : -2;
      };
      let w = even(customW);
      const h = even(customH);
      if (w === -2 && h === -2) w = 1280;
      return `${w}:${h}`;
    }
    // Presets set the *short* side (720p = 720 lines) and keep the aspect ratio, so
    // vertical/square videos aren't stretched into 16:9.
    const p = PRESETS.find((pr) => pr.label === preset)!;
    return `'if(gte(iw,ih),-2,${p.h})':'if(gte(iw,ih),${p.h},-2)'`;
  }

  return (
    <VideoToolLayout
      locale={locale}
      toolName="ResizeVideo"
      t={t}
      renderOptions={() => (
        <>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {ui.resolution}
            </label>
            <div className="grid grid-cols-4 gap-3">
              {PRESETS.map((p) => (
                <button
                  key={p.label}
                  onClick={() => setPreset(p.label)}
                  className={`px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    preset === p.label
                      ? 'bg-brand-500 text-white shadow-md'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  {p.label === 'Custom' ? ui.custom : p.label}
                </button>
              ))}
            </div>
          </div>

          {preset === 'Custom' && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {ui.widthPx}
                </label>
                <input
                  type="number"
                  value={customW}
                  onChange={(e) => setCustomW(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {ui.heightPx}
                </label>
                <input
                  type="number"
                  value={customH}
                  onChange={(e) => setCustomH(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                />
              </div>
            </div>
          )}
        </>
      )}
      processFile={async (ffmpeg, file) => {
        const input = 'input' + getExtension(file.name);
        const output = 'output.mp4';
        await ffmpeg.writeFile(input, await fetchFile(file));
        await execOrThrow(ffmpeg, ['-i', input, '-vf', `scale=${getScale()}`, output]);
        const data = await ffmpeg.readFile(output);
        await ffmpeg.deleteFile(input);
        await ffmpeg.deleteFile(output);
        return { data: data as Uint8Array, filename: outputFilename(file.name, 'resized_', '.mp4'), mime: 'video/mp4' };
      }}
    />
  );
}

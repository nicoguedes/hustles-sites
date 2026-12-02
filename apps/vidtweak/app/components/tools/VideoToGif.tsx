'use client';

import { useState } from 'react';
import { fetchFile } from '@ffmpeg/util';
import VideoToolLayout, { type ToolTranslations, getExtension } from '../VideoToolLayout';
import { execOrThrow } from '../../utils/ffmpeg';
import { getToolUi } from '../../i18n/toolUi';

const FPS_OPTIONS = [
  { label: '10 fps', value: 10 },
  { label: '15 fps', value: 15 },
  { label: '20 fps', value: 20 },
];

const WIDTH_OPTIONS = [
  { label: '320px', value: 320 },
  { label: '480px', value: 480 },
  { label: '640px', value: 640 },
];

export default function VideoToGif({ locale, t }: { locale: string; t: ToolTranslations }) {
  const ui = getToolUi(locale);
  const [fps, setFps] = useState(15);
  const [width, setWidth] = useState(480);

  return (
    <VideoToolLayout
      locale={locale}
      toolName="VideoToGif"
      t={t}
      renderOptions={() => (
        <>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {ui.frameRate}
            </label>
            <div className="grid grid-cols-3 gap-3">
              {FPS_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setFps(opt.value)}
                  className={`px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    fps === opt.value
                      ? 'bg-brand-500 text-white shadow-md'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {ui.width}
            </label>
            <div className="grid grid-cols-3 gap-3">
              {WIDTH_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setWidth(opt.value)}
                  className={`px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    width === opt.value
                      ? 'bg-brand-500 text-white shadow-md'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
      processFile={async (ffmpeg, file) => {
        const input = 'input' + getExtension(file.name);
        const output = 'output.gif';
        await ffmpeg.writeFile(input, await fetchFile(file));
        await execOrThrow(ffmpeg, [
          '-i', input,
          '-vf', `fps=${fps},scale=${width}:-1:flags=lanczos`,
          output,
        ]);
        const data = await ffmpeg.readFile(output);
        await ffmpeg.deleteFile(input);
        await ffmpeg.deleteFile(output);
        return {
          data: data as Uint8Array,
          filename: `${file.name.replace(/\.[^.]+$/, '')}.gif`,
          mime: 'image/gif',
        };
      }}
    />
  );
}

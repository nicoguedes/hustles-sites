'use client';

import { fetchFile } from '@ffmpeg/util';
import VideoToolLayout, { type ToolTranslations, getExtension } from '../VideoToolLayout';

export default function RemoveAudio({ locale, t }: { locale: string; t: ToolTranslations }) {
  return (
    <VideoToolLayout
      toolName="RemoveAudio"
      t={t}
      renderOptions={() => (
        <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-xl p-4">
          <p className="text-sm text-blue-700 dark:text-blue-400">
            This will create a silent copy of your video with all audio tracks removed. The video quality remains unchanged.
          </p>
        </div>
      )}
      processFile={async (ffmpeg, file) => {
        const input = 'input' + getExtension(file.name);
        const output = 'output.mp4';
        await ffmpeg.writeFile(input, await fetchFile(file));
        await ffmpeg.exec(['-i', input, '-an', '-c:v', 'copy', output]);
        const data = await ffmpeg.readFile(output);
        await ffmpeg.deleteFile(input);
        await ffmpeg.deleteFile(output);
        return { data: data as Uint8Array, filename: `muted_${file.name}`, mime: 'video/mp4' };
      }}
    />
  );
}

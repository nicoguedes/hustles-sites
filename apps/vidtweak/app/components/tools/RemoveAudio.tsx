'use client';

import { fetchFile } from '@ffmpeg/util';
import VideoToolLayout, { type ToolTranslations, getExtension } from '../VideoToolLayout';
import { execOrThrow, outputFilename } from '../../utils/ffmpeg';
import { getToolUi } from '../../i18n/toolUi';

export default function RemoveAudio({ locale, t }: { locale: string; t: ToolTranslations }) {
  const ui = getToolUi(locale);
  return (
    <VideoToolLayout
      locale={locale}
      toolName="RemoveAudio"
      t={t}
      renderOptions={() => (
        <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-xl p-4">
          <p className="text-sm text-blue-700 dark:text-blue-400">
            {ui.removeAudioNote}
          </p>
        </div>
      )}
      processFile={async (ffmpeg, file) => {
        const input = 'input' + getExtension(file.name);
        const output = 'output.mp4';
        await ffmpeg.writeFile(input, await fetchFile(file));
        // Stream copy when possible; re-encode if the video codec can't go into MP4 as-is.
        const ret = await ffmpeg.exec(['-i', input, '-an', '-c:v', 'copy', output]);
        if (ret !== 0) {
          await ffmpeg.deleteFile(output).catch(() => {});
          await execOrThrow(ffmpeg, ['-y', '-i', input, '-an', '-c:v', 'libx264', '-preset', 'ultrafast', output]);
        }
        const data = await ffmpeg.readFile(output);
        await ffmpeg.deleteFile(input);
        await ffmpeg.deleteFile(output);
        return { data: data as Uint8Array, filename: outputFilename(file.name, 'muted_', '.mp4'), mime: 'video/mp4' };
      }}
    />
  );
}

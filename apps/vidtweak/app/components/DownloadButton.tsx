'use client';

import { useEffect, useMemo } from 'react';
import { formatFileSize } from '../utils/format';

interface Props {
  data: Uint8Array;
  filename: string;
  label: string;
  mime?: string;
}

export default function DownloadButton({ data, filename, label, mime }: Props) {
  const url = useMemo(() => {
    const blob = new Blob([data as BlobPart], { type: mime || 'video/mp4' });
    return URL.createObjectURL(blob);
  }, [data, mime]);

  // Release the blob when the result changes or the button unmounts ("Start over",
  // navigation) — otherwise every processed video stays in memory until page unload.
  useEffect(() => () => URL.revokeObjectURL(url), [url]);

  return (
    <a
      href={url}
      download={filename}
      className="btn-primary"
    >
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
      </svg>
      {label} ({formatFileSize(data.length)})
    </a>
  );
}

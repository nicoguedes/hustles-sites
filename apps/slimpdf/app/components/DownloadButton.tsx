'use client';

import { formatFileSize } from '../utils/format';

interface DownloadButtonProps {
  data: Uint8Array | Blob | null;
  filename: string;
  size?: number;
  label?: string;
  disabled?: boolean;
}

export default function DownloadButton({
  data,
  filename,
  size,
  label = 'Download',
  disabled = false,
}: DownloadButtonProps) {
  function handleDownload() {
    if (!data) return;

    const blob = data instanceof Blob ? data : new Blob([new Uint8Array(data) as BlobPart]);
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  return (
    <button
      onClick={handleDownload}
      disabled={disabled || !data}
      className="btn-primary text-lg px-8 py-4"
    >
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
      </svg>
      {label}
      {size != null && (
        <span className="text-sm opacity-75">({formatFileSize(size)})</span>
      )}
    </button>
  );
}

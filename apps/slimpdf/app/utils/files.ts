import { PDFDocument } from 'pdf-lib';

/**
 * Many browsers/OSes report an empty or non-standard MIME type for PDFs
 * (e.g. Windows without a PDF reader, files dragged from some apps, or
 * `application/x-pdf`). Fall back to the file extension.
 */
export function isPdfFile(f: File): boolean {
  return (
    f.type === 'application/pdf' ||
    f.type === 'application/x-pdf' ||
    /\.pdf$/i.test(f.name)
  );
}

export function isImageFile(f: File): boolean {
  return f.type.startsWith('image/') || /\.(jpe?g|png|webp|gif|bmp|avif)$/i.test(f.name);
}

/**
 * Load a PDF with pdf-lib. pdf-lib cannot decrypt encrypted PDFs; with
 * `ignoreEncryption` it "succeeds" but every page it copies or saves keeps
 * encrypted streams without the key, producing a broken/blank file. Fail
 * loudly instead so the UI shows an error.
 */
export async function loadPdf(data: ArrayBuffer | Uint8Array): Promise<PDFDocument> {
  const doc = await PDFDocument.load(data, { ignoreEncryption: true });
  if (doc.isEncrypted) {
    throw new Error('Encrypted PDFs are not supported');
  }
  return doc;
}

/** Load an image file into an <img>, always releasing the temporary object URL. */
export function loadImageFromFile(file: Blob): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Could not decode image'));
    };
    img.src = url;
  });
}

export function canvasToBlob(canvas: HTMLCanvasElement, type: string, quality?: number): Promise<Blob> {
  if (type === 'image/bmp') return Promise.resolve(encodeBmp(canvas));
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error('Failed to encode canvas'))),
      type,
      quality
    );
  });
}

/**
 * No browser implements BMP in canvas.toBlob — it silently falls back to PNG.
 * Encode a 24-bit bottom-up BMP manually.
 */
export function encodeBmp(canvas: HTMLCanvasElement): Blob {
  const { width, height } = canvas;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas not supported');
  const { data } = ctx.getImageData(0, 0, width, height);
  const rowSize = Math.ceil((width * 3) / 4) * 4;
  const imageSize = rowSize * height;
  const buffer = new ArrayBuffer(54 + imageSize);
  const view = new DataView(buffer);
  // BITMAPFILEHEADER
  view.setUint8(0, 0x42);
  view.setUint8(1, 0x4d);
  view.setUint32(2, 54 + imageSize, true);
  view.setUint32(10, 54, true);
  // BITMAPINFOHEADER
  view.setUint32(14, 40, true);
  view.setInt32(18, width, true);
  view.setInt32(22, height, true);
  view.setUint16(26, 1, true);
  view.setUint16(28, 24, true);
  view.setUint32(34, imageSize, true);
  view.setInt32(38, 2835, true);
  view.setInt32(42, 2835, true);
  const out = new Uint8Array(buffer);
  for (let y = 0; y < height; y++) {
    const src = (height - 1 - y) * width * 4;
    let dst = 54 + y * rowSize;
    for (let x = 0; x < width; x++) {
      const i = src + x * 4;
      out[dst++] = data[i + 2];
      out[dst++] = data[i + 1];
      out[dst++] = data[i];
    }
  }
  return new Blob([out], { type: 'image/bmp' });
}

const MIME_EXT: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/bmp': 'bmp',
};

/** Extension matching what the browser actually encoded (e.g. Safari may return PNG when WebP is requested). */
export function extForBlob(blob: Blob, fallback: string): string {
  return MIME_EXT[blob.type] ?? fallback;
}

/**
 * Trigger a download. Revoking the object URL synchronously right after
 * `click()` can cancel the download in Firefox/Safari, so defer it.
 */
export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 30_000);
}

/** Download several blobs; browsers block rapid successive programmatic downloads, so space them out. */
export async function downloadMany(items: { blob: Blob; filename: string }[]): Promise<void> {
  for (let i = 0; i < items.length; i++) {
    downloadBlob(items[i].blob, items[i].filename);
    if (i < items.length - 1) await new Promise((r) => setTimeout(r, 250));
  }
}

/** PDF /Rotate must be a multiple of 90 in [0, 360). */
export function normalizeRotation(angle: number): number {
  return ((Math.round(angle / 90) * 90) % 360 + 360) % 360;
}

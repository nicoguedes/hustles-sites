import { PDFDocument, PDFFont, PDFPage, StandardFonts, rgb } from 'pdf-lib';

export const A4_WIDTH = 595.28;
export const A4_HEIGHT = 841.89;
export const MARGIN = 56;

export type PdfContext = {
  doc: PDFDocument;
  page: PDFPage;
  font: PDFFont;
  bold: PDFFont;
  y: number;
};

export async function createPdf(): Promise<PdfContext> {
  const doc = await PDFDocument.create();
  const page = doc.addPage([A4_WIDTH, A4_HEIGHT]);
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  return { doc, page, font, bold, y: A4_HEIGHT - MARGIN };
}

export function addPage(ctx: PdfContext): void {
  ctx.page = ctx.doc.addPage([A4_WIDTH, A4_HEIGHT]);
  ctx.y = A4_HEIGHT - MARGIN;
}

export function ensureSpace(ctx: PdfContext, needed: number): void {
  if (ctx.y - needed < MARGIN) {
    addPage(ctx);
  }
}

export function wrapText(text: string, font: PDFFont, size: number, maxWidth: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    const width = font.widthOfTextAtSize(candidate, size);
    if (width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = candidate;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export function drawParagraph(
  ctx: PdfContext,
  text: string,
  options: { font?: PDFFont; size?: number; lineHeight?: number; align?: 'left' | 'justify' } = {},
): void {
  const size = options.size ?? 11;
  const font = options.font ?? ctx.font;
  const lineHeight = options.lineHeight ?? size * 1.5;
  const maxWidth = A4_WIDTH - MARGIN * 2;
  const lines = wrapText(text, font, size, maxWidth);

  for (const line of lines) {
    ensureSpace(ctx, lineHeight);
    ctx.page.drawText(line, {
      x: MARGIN,
      y: ctx.y - size,
      size,
      font,
      color: rgb(0, 0, 0),
    });
    ctx.y -= lineHeight;
  }
}

export function drawHeading(ctx: PdfContext, text: string, size = 14): void {
  ensureSpace(ctx, size * 2);
  ctx.y -= size * 0.5;
  ctx.page.drawText(text, {
    x: MARGIN,
    y: ctx.y - size,
    size,
    font: ctx.bold,
    color: rgb(0, 0, 0),
  });
  ctx.y -= size * 1.6;
}

export function drawSpacer(ctx: PdfContext, height = 8): void {
  ctx.y -= height;
}

export function drawCenteredText(ctx: PdfContext, text: string, size = 16, font?: PDFFont): void {
  ensureSpace(ctx, size * 2);
  const f = font ?? ctx.bold;
  const width = f.widthOfTextAtSize(text, size);
  const x = (A4_WIDTH - width) / 2;
  ctx.page.drawText(text, {
    x,
    y: ctx.y - size,
    size,
    font: f,
    color: rgb(0, 0, 0),
  });
  ctx.y -= size * 1.6;
}

export function drawSignatureLine(ctx: PdfContext, label: string): void {
  ensureSpace(ctx, 60);
  ctx.y -= 30;
  const lineWidth = 280;
  const startX = (A4_WIDTH - lineWidth) / 2;
  ctx.page.drawLine({
    start: { x: startX, y: ctx.y },
    end: { x: startX + lineWidth, y: ctx.y },
    thickness: 0.8,
    color: rgb(0, 0, 0),
  });
  ctx.y -= 14;
  const labelWidth = ctx.font.widthOfTextAtSize(label, 10);
  ctx.page.drawText(label, {
    x: (A4_WIDTH - labelWidth) / 2,
    y: ctx.y,
    size: 10,
    font: ctx.font,
    color: rgb(0, 0, 0),
  });
  ctx.y -= 16;
}

export async function downloadPdf(doc: PDFDocument, filename: string): Promise<void> {
  const bytes = await doc.save();
  const blob = new Blob([bytes as BlobPart], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function formatBRL(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
}

export function formatDateBR(date: Date): string {
  const months = [
    'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
    'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro',
  ];
  return `${date.getDate()} de ${months[date.getMonth()]} de ${date.getFullYear()}`;
}

export function safeText(text: string): string {
  return text.replace(/[\u2018\u2019]/g, "'").replace(/[\u201C\u201D]/g, '"').replace(/\u2014/g, '-').replace(/\u2013/g, '-');
}

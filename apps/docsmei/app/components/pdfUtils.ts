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

// Caracteres fora da faixa Latin-1 que existem na codificação WinAnsi das fontes padrão do PDF.
const WINANSI_EXTRA = new Set(
  '\u20AC\u201A\u0192\u201E\u2026\u2020\u2021\u02C6\u2030\u0160\u2039\u0152\u017D\u2018\u2019\u201C\u201D\u2022\u2013\u2014\u02DC\u2122\u0161\u203A\u0153\u017E\u0178'.split(''),
);

/**
 * As fontes padrão do pdf-lib (Helvetica) só codificam WinAnsi: emoji, tabs, setas ou letras de
 * outros alfabetos coladas no formulário fazem `drawText` lançar exceção e o PDF não é gerado.
 * Esta função troca o que não é suportado por equivalentes seguros.
 */
export function sanitizePdfText(text: string): string {
  return text
    .normalize('NFC')
    .replace(/\t/g, ' ')
    .replace(/\r\n?/g, '\n')
    .replace(/[\u00A0\u2000-\u200B\u202F\u205F\u3000]/g, ' ')
    .replace(/[\u2010-\u2012\u2212]/g, '-')
    .replace(/\u2192/g, '->')
    .replace(/\u2190/g, '<-')
    .replace(/\u2265/g, '>=')
    .replace(/\u2264/g, '<=')
    .split('')
    .map((ch) => {
      const code = ch.charCodeAt(0);
      if (ch === '\n') return ch;
      if (code >= 0x20 && code <= 0x7e) return ch;
      if (code >= 0xa0 && code <= 0xff) return ch;
      if (WINANSI_EXTRA.has(ch)) return ch;
      // Remove acentos de letras não suportadas (ex.: "ő" -> "o"); o resto vira "?" ou some
      const base = ch.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      if (base && base.charCodeAt(0) >= 0x20 && base.charCodeAt(0) <= 0x7e) return base;
      if (code >= 0xd800 && code <= 0xdfff) return ''; // metade de emoji (par substituto)
      if (code < 0x20) return '';
      return '?';
    })
    .join('');
}

/** Faz a fonte aceitar qualquer texto, aplicando sanitizePdfText antes de codificar/medir. */
function makeSafe(font: PDFFont): PDFFont {
  const encode = font.encodeText.bind(font);
  const width = font.widthOfTextAtSize.bind(font);
  font.encodeText = (text: string) => encode(sanitizePdfText(text));
  font.widthOfTextAtSize = (text: string, size: number) => width(sanitizePdfText(text), size);
  return font;
}

export async function createPdf(): Promise<PdfContext> {
  const doc = await PDFDocument.create();
  doc.setProducer('DocsMEI (docsmei.com)');
  doc.setCreator('DocsMEI');
  const page = doc.addPage([A4_WIDTH, A4_HEIGHT]);
  const font = makeSafe(await doc.embedFont(StandardFonts.Helvetica));
  const bold = makeSafe(await doc.embedFont(StandardFonts.HelveticaBold));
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

/** Quebra uma palavra maior que a linha (URL, e-mail, sequência sem espaços). */
function splitLongWord(word: string, font: PDFFont, size: number, maxWidth: number): string[] {
  const parts: string[] = [];
  let cur = '';
  for (const ch of word.split('')) {
    if (cur && font.widthOfTextAtSize(cur + ch, size) > maxWidth) {
      parts.push(cur);
      cur = ch;
    } else {
      cur += ch;
    }
  }
  if (cur) parts.push(cur);
  return parts;
}

/**
 * Quebra o texto em linhas que cabem em maxWidth. Respeita quebras de linha do usuário
 * ("\n" vira nova linha; "\n\n" vira linha em branco entre parágrafos).
 */
export function wrapText(text: string, font: PDFFont, size: number, maxWidth: number): string[] {
  const lines: string[] = [];
  const paragraphs = sanitizePdfText(text).split('\n');

  paragraphs.forEach((para) => {
    const words = para.split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      lines.push('');
      return;
    }
    let current = '';
    for (const word of words) {
      const pieces = font.widthOfTextAtSize(word, size) > maxWidth ? splitLongWord(word, font, size, maxWidth) : [word];
      for (const piece of pieces) {
        const candidate = current ? `${current} ${piece}` : piece;
        if (font.widthOfTextAtSize(candidate, size) > maxWidth && current) {
          lines.push(current);
          current = piece;
        } else {
          current = candidate;
        }
      }
    }
    if (current) lines.push(current);
  });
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
    if (!line) {
      ctx.y -= lineHeight * 0.6;
      continue;
    }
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
  // Reserva espaço para o título + 2 linhas de texto, evitando título órfão no fim da página
  ensureSpace(ctx, size * 2 + 30);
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
  ensureSpace(ctx, 70);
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
  // Revogar imediatamente cancela o download em alguns navegadores (Safari/Firefox)
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}

export function formatBRL(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
}

/** Mostra um aviso amigável quando a geração do PDF falha, em vez de falhar em silêncio. */
export function reportPdfError(err: unknown): void {
  console.error('[DocsMEI] Erro ao gerar PDF', err);
  if (typeof window !== 'undefined') {
    window.alert('Não foi possível gerar o PDF. Revise os campos e tente novamente.');
  }
}

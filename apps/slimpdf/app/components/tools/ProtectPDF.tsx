'use client';

import { useState, useCallback } from 'react';
import { PDFDocument } from 'pdf-lib';
import FileDropZone from '../FileDropZone';
import ProgressBar from '../ProgressBar';
import DownloadButton from '../DownloadButton';
import { formatFileSize } from '../../utils/format';
import { tools as toolDefs, type Locale } from '../../i18n/config';
import type { ToolEditorialContent } from '../../i18n/dictionaries';

export interface ProtectToolTranslations {
  title: string;
  description: string;
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string[];
  dropLabel: string;
  dropSublabel: string;
  changeFile: string;
  password: string;
  confirmPassword: string;
  protecting: string;
  errorInvalid: string;
  errorFailed: string;
  errorNoPassword: string;
  errorMismatch: string;
  protectComplete: string;
  downloadBtn: string;
  pageCount: string;
  strength: string;
  weak: string;
  medium: string;
  strong: string;
}

interface Props {
  locale: Locale;
  t: ProtectToolTranslations;
  editorial: ToolEditorialContent;
}

function getPasswordStrength(pw: string): 'weak' | 'medium' | 'strong' {
  let score = 0;
  if (pw.length >= 8) score++;
  if (pw.length >= 12) score++;
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) score++;
  if (/\d/.test(pw)) score++;
  if (/[^a-zA-Z0-9]/.test(pw)) score++;
  if (score <= 2) return 'weak';
  if (score <= 3) return 'medium';
  return 'strong';
}

// RC4 encryption implementation for PDF password protection
function rc4(key: Uint8Array, data: Uint8Array): Uint8Array {
  const s = new Uint8Array(256);
  for (let i = 0; i < 256; i++) s[i] = i;
  let j = 0;
  for (let i = 0; i < 256; i++) {
    j = (j + s[i] + key[i % key.length]) & 0xff;
    [s[i], s[j]] = [s[j], s[i]];
  }
  const output = new Uint8Array(data.length);
  let x = 0;
  j = 0;
  for (let i = 0; i < data.length; i++) {
    x = (x + 1) & 0xff;
    j = (j + s[x]) & 0xff;
    [s[x], s[j]] = [s[j], s[x]];
    output[i] = data[i] ^ s[(s[x] + s[j]) & 0xff];
  }
  return output;
}

function md5(data: Uint8Array): Uint8Array {
  // Simple MD5 - using SubtleCrypto would be async, so we use a sync implementation
  // For PDF encryption we need MD5 which is part of the spec
  function md5core(message: Uint8Array): Uint8Array {
    const msgLen = message.length;
    const numBits = msgLen * 8;
    // Padding
    let padLen = 56 - ((msgLen + 1) % 64);
    if (padLen < 0) padLen += 64;
    const padded = new Uint8Array(msgLen + 1 + padLen + 8);
    padded.set(message);
    padded[msgLen] = 0x80;
    // Length in bits as 64-bit little-endian
    padded[padded.length - 8] = numBits & 0xff;
    padded[padded.length - 7] = (numBits >>> 8) & 0xff;
    padded[padded.length - 6] = (numBits >>> 16) & 0xff;
    padded[padded.length - 5] = (numBits >>> 24) & 0xff;

    const S = [
      7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22,
      5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20,
      4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23,
      6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21,
    ];
    const K = new Uint32Array(64);
    for (let i = 0; i < 64; i++) {
      K[i] = Math.floor(Math.abs(Math.sin(i + 1)) * 0x100000000) >>> 0;
    }

    let a0 = 0x67452301 >>> 0;
    let b0 = 0xefcdab89 >>> 0;
    let c0 = 0x98badcfe >>> 0;
    let d0 = 0x10325476 >>> 0;

    for (let offset = 0; offset < padded.length; offset += 64) {
      const M = new Uint32Array(16);
      for (let j = 0; j < 16; j++) {
        M[j] =
          padded[offset + j * 4] |
          (padded[offset + j * 4 + 1] << 8) |
          (padded[offset + j * 4 + 2] << 16) |
          (padded[offset + j * 4 + 3] << 24);
        M[j] = M[j] >>> 0;
      }

      let A = a0;
      let B = b0;
      let C = c0;
      let D = d0;

      for (let i = 0; i < 64; i++) {
        let F: number;
        let g: number;
        if (i < 16) {
          F = (B & C) | (~B & D);
          g = i;
        } else if (i < 32) {
          F = (D & B) | (~D & C);
          g = (5 * i + 1) % 16;
        } else if (i < 48) {
          F = B ^ C ^ D;
          g = (3 * i + 5) % 16;
        } else {
          F = C ^ (B | ~D);
          g = (7 * i) % 16;
        }
        F = (F + A + K[i] + M[g]) >>> 0;
        A = D;
        D = C;
        C = B;
        const rotated = ((F << S[i]) | (F >>> (32 - S[i]))) >>> 0;
        B = (B + rotated) >>> 0;
      }

      a0 = (a0 + A) >>> 0;
      b0 = (b0 + B) >>> 0;
      c0 = (c0 + C) >>> 0;
      d0 = (d0 + D) >>> 0;
    }

    const result = new Uint8Array(16);
    for (let i = 0; i < 4; i++) {
      result[i] = (a0 >>> (i * 8)) & 0xff;
      result[i + 4] = (b0 >>> (i * 8)) & 0xff;
      result[i + 8] = (c0 >>> (i * 8)) & 0xff;
      result[i + 12] = (d0 >>> (i * 8)) & 0xff;
    }
    return result;
  }
  return md5core(data);
}

const PDF_PADDING = new Uint8Array([
  0x28, 0xbf, 0x4e, 0x5e, 0x4e, 0x75, 0x8a, 0x41,
  0x64, 0x00, 0x4e, 0x56, 0xff, 0xfa, 0x01, 0x08,
  0x2e, 0x2e, 0x00, 0xb6, 0xd0, 0x68, 0x3e, 0x80,
  0x2f, 0x0c, 0xa9, 0xfe, 0x64, 0x53, 0x69, 0x7a,
]);

function padPassword(password: string): Uint8Array {
  const encoder = new TextEncoder();
  const pw = encoder.encode(password);
  const padded = new Uint8Array(32);
  const len = Math.min(pw.length, 32);
  padded.set(pw.subarray(0, len));
  if (len < 32) {
    padded.set(PDF_PADDING.subarray(0, 32 - len), len);
  }
  return padded;
}

function computeOwnerKey(ownerPw: string, userPw: string): { ownerHash: Uint8Array; ownerKey: Uint8Array } {
  const ownerPadded = padPassword(ownerPw);
  const ownerDigest = md5(ownerPadded);
  const key = ownerDigest.subarray(0, 5); // 40-bit RC4 key (revision 2)
  const userPadded = padPassword(userPw);
  const ownerHash = rc4(key, userPadded);
  return { ownerHash, ownerKey: key };
}

function computeUserHash(userPw: string, ownerHash: Uint8Array, permissions: number, fileId: Uint8Array): { userHash: Uint8Array; encKey: Uint8Array } {
  const userPadded = padPassword(userPw);
  const permBytes = new Uint8Array(4);
  permBytes[0] = permissions & 0xff;
  permBytes[1] = (permissions >> 8) & 0xff;
  permBytes[2] = (permissions >> 16) & 0xff;
  permBytes[3] = (permissions >> 24) & 0xff;

  const concat = new Uint8Array(userPadded.length + ownerHash.length + permBytes.length + fileId.length);
  let offset = 0;
  concat.set(userPadded, offset); offset += userPadded.length;
  concat.set(ownerHash, offset); offset += ownerHash.length;
  concat.set(permBytes, offset); offset += permBytes.length;
  concat.set(fileId, offset);

  const encKey = md5(concat).subarray(0, 5);
  const userHash = rc4(encKey, PDF_PADDING);
  return { userHash, encKey };
}

function generateFileId(): Uint8Array {
  const id = new Uint8Array(16);
  crypto.getRandomValues(id);
  return id;
}

function hexEncode(data: Uint8Array): string {
  return Array.from(data).map((b) => b.toString(16).padStart(2, '0')).join('');
}

export default function ProtectPDF({ locale, t, editorial }: Props) {
  const [file, setFile] = useState<File | null>(null);
  const [pageCount, setPageCount] = useState(0);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<Uint8Array | null>(null);
  const [error, setError] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleFiles = useCallback(
    async (files: File[]) => {
      const pdf = files.find((f) => f.type === 'application/pdf');
      if (!pdf) {
        setError(t.errorInvalid);
        return;
      }
      setFile(pdf);
      setResult(null);
      setError('');
      try {
        const arrayBuffer = await pdf.arrayBuffer();
        const doc = await PDFDocument.load(arrayBuffer, { ignoreEncryption: true });
        setPageCount(doc.getPageCount());
      } catch {
        setError(t.errorFailed);
      }
    },
    [t.errorInvalid, t.errorFailed]
  );

  async function protect() {
    if (!file) return;
    if (!password) {
      setError(t.errorNoPassword);
      return;
    }
    if (password !== confirmPassword) {
      setError(t.errorMismatch);
      return;
    }

    setProcessing(true);
    setProgress(10);
    setError('');

    try {
      const arrayBuffer = await file.arrayBuffer();
      const pdfBytes = new Uint8Array(arrayBuffer);

      setProgress(20);

      // Load with pdf-lib to normalize the document
      const pdfDoc = await PDFDocument.load(pdfBytes, { ignoreEncryption: true });
      const savedBytes = await pdfDoc.save();

      setProgress(40);

      // Now inject encryption dictionary into the raw PDF
      const fileId = generateFileId();
      const permissions = -3904; // Allow printing and copying disabled (standard restricted)

      const { ownerHash } = computeOwnerKey(password, '');
      const { userHash, encKey } = computeUserHash('', ownerHash, permissions, fileId);

      setProgress(60);

      // Parse the saved PDF and inject encrypt dict + modify trailer
      const pdfStr = new TextDecoder('latin1').decode(savedBytes);

      // Find the last xref position
      const startxrefMatch = pdfStr.match(/startxref\s+(\d+)\s+%%EOF\s*$/);
      if (!startxrefMatch) throw new Error('Invalid PDF structure');

      const xrefOffset = parseInt(startxrefMatch[1], 10);

      // Find trailer
      const trailerIdx = pdfStr.lastIndexOf('trailer');
      if (trailerIdx === -1) throw new Error('No trailer found');

      // Find the max object number
      let maxObjNum = 0;
      let match: RegExpExecArray | null;
      const objRegex = /(\d+)\s+\d+\s+obj/g;
      while ((match = objRegex.exec(pdfStr)) !== null) {
        const n = parseInt(match[1], 10);
        if (n > maxObjNum) maxObjNum = n;
      }
      const encryptObjNum = maxObjNum + 1;

      // Build the encrypt dictionary object
      const ownerHex = hexEncode(ownerHash);
      const userHex = hexEncode(userHash);
      const encryptObj = `${encryptObjNum} 0 obj\n<<\n/Filter /Standard\n/V 1\n/R 2\n/O <${ownerHex}>\n/U <${userHex}>\n/P ${permissions}\n/Length 40\n>>\nendobj\n`;

      // Build new file ID
      const fileIdHex = hexEncode(fileId);

      // Find existing /ID in trailer or add one
      // Replace trailer to include /Encrypt reference and /ID
      const trailerEndIdx = pdfStr.indexOf('>>', trailerIdx);
      const trailerContent = pdfStr.substring(trailerIdx, trailerEndIdx + 2);

      // Remove any existing /ID entry
      let newTrailer = trailerContent.replace(/\/ID\s*\[[^\]]*\]/, '');
      // Add /Encrypt and /ID before the closing >>
      newTrailer = newTrailer.replace(
        />>$/,
        `/Encrypt ${encryptObjNum} 0 R\n/ID [<${fileIdHex}> <${fileIdHex}>]\n>>`
      );

      setProgress(80);

      // Reconstruct the PDF
      const beforeTrailer = pdfStr.substring(0, trailerIdx);
      const afterTrailerEnd = pdfStr.substring(trailerEndIdx + 2);

      // Insert encrypt object before trailer, update startxref
      const newPdfStr =
        beforeTrailer +
        encryptObj +
        newTrailer +
        afterTrailerEnd.replace(
          /startxref\s+\d+/,
          `startxref\n${xrefOffset}`
        );

      const encoder = new TextEncoder();
      const resultBytes = new Uint8Array(newPdfStr.length);
      for (let i = 0; i < newPdfStr.length; i++) {
        resultBytes[i] = newPdfStr.charCodeAt(i);
      }

      setProgress(100);
      setResult(resultBytes);
    } catch (err) {
      console.error(err);
      setError(t.errorFailed);
    } finally {
      setProcessing(false);
    }
  }

  function reset() {
    setFile(null);
    setPageCount(0);
    setResult(null);
    setProgress(0);
    setError('');
    setPassword('');
    setConfirmPassword('');
  }

  const strength = password ? getPasswordStrength(password) : null;
  const strengthColors = {
    weak: 'bg-red-500',
    medium: 'bg-yellow-500',
    strong: 'bg-green-500',
  };
  const strengthLabels = {
    weak: t.weak,
    medium: t.medium,
    strong: t.strong,
  };

  const toolSlug = toolDefs.find((td) => td.id === 'protect-pdf')?.slugs[locale] ?? 'protect-pdf';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: t.title,
            description: t.description,
            url: `https://slimpdf.org/${locale}/${toolSlug}`,
            applicationCategory: 'UtilityApplication',
            operatingSystem: 'Any',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
          }),
        }}
      />
      <div className="max-w-3xl mx-auto text-center mb-10">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white">
          {t.title}
        </h1>
        <p className="mt-3 text-lg text-gray-600 dark:text-gray-400">{t.description}</p>
      </div>

      <div className="max-w-3xl mx-auto space-y-6">
        {!file ? (
          <FileDropZone
            accept=".pdf,application/pdf"
            onFiles={handleFiles}
            label={t.dropLabel}
            sublabel={t.dropSublabel}
            icon="pdf"
          />
        ) : (
          <div className="card space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-semibold text-gray-900 dark:text-white">{file.name}</h2>
                <p className="text-sm text-gray-500">
                  {formatFileSize(file.size)} &middot; {t.pageCount.replace('{count}', String(pageCount))}
                </p>
              </div>
              <button onClick={reset} className="text-sm text-brand-500 hover:text-brand-600 transition-colors">
                {t.changeFile}
              </button>
            </div>

            {/* Password inputs */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  {t.password}
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white px-3 py-2 pr-10 text-sm"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                  >
                    {showPassword ? (
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                      </svg>
                    ) : (
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    )}
                  </button>
                </div>

                {/* Password strength indicator */}
                {strength && (
                  <div className="mt-2">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${strengthColors[strength]}`}
                          style={{ width: strength === 'weak' ? '33%' : strength === 'medium' ? '66%' : '100%' }}
                        />
                      </div>
                      <span className="text-xs text-gray-500">
                        {t.strength}: {strengthLabels[strength]}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  {t.confirmPassword}
                </label>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white px-3 py-2 text-sm"
                  placeholder="••••••••"
                />
                {confirmPassword && password !== confirmPassword && (
                  <p className="mt-1 text-xs text-red-500">{t.errorMismatch}</p>
                )}
              </div>
            </div>

            {processing && <ProgressBar progress={progress} label={t.protecting} />}

            {error && (
              <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl text-red-700 dark:text-red-400 text-sm">
                {error}
              </div>
            )}

            {result && (
              <div className="p-6 bg-green-50 dark:bg-green-900/10 border border-green-200 dark:border-green-800 rounded-xl">
                <div className="flex items-center gap-2 text-green-700 dark:text-green-400 mb-2">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                  </svg>
                  <span className="font-semibold">{t.protectComplete}</span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {formatFileSize(result.length)}
                </p>
              </div>
            )}

            <div className="flex flex-wrap gap-3">
              {!result && !processing && (
                <button
                  onClick={protect}
                  disabled={!password || password !== confirmPassword}
                  className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                  </svg>
                  {t.protecting.replace('...', '')}
                </button>
              )}
              {result && (
                <DownloadButton
                  data={result}
                  filename={`protected-${file.name}`}
                  size={result.length}
                  label={t.downloadBtn}
                />
              )}
            </div>
          </div>
        )}
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: editorial.faq.map((item) => ({
              '@type': 'Question',
              name: item.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: item.answer,
              },
            })),
          }),
        }}
      />

      <div className="mt-16 max-w-3xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white mb-8">
          {editorial.heading}
        </h2>
        <div className="space-y-8">
          {editorial.sections.map((section, i) => (
            <div key={i}>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{section.heading}</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{section.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white mb-6">FAQ</h2>
          <div className="space-y-6">
            {editorial.faq.map((item, i) => (
              <div key={i} className="border-b border-gray-200 dark:border-gray-700 pb-6 last:border-0">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{item.question}</h3>
                <p className="text-gray-600 dark:text-gray-400">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

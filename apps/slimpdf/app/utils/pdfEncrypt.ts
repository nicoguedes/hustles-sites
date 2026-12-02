/**
 * PDF Standard Security Handler encryption (revision 3, RC4 128-bit),
 * implemented on top of pdf-lib's object model. pdf-lib cannot encrypt by
 * itself; this encrypts every string and stream of every indirect object and
 * writes the /Encrypt dictionary and /ID into the trailer.
 */
import {
  PDFDocument,
  PDFDict,
  PDFArray,
  PDFString,
  PDFHexString,
  PDFStream,
  PDFRawStream,
  PDFName,
  PDFNumber,
  PDFRef,
  PDFObject,
} from 'pdf-lib';

export function rc4(key: Uint8Array, data: Uint8Array): Uint8Array {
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

export function md5(data: Uint8Array): Uint8Array {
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

export const PDF_PADDING = new Uint8Array([
  0x28, 0xbf, 0x4e, 0x5e, 0x4e, 0x75, 0x8a, 0x41,
  0x64, 0x00, 0x4e, 0x56, 0xff, 0xfa, 0x01, 0x08,
  0x2e, 0x2e, 0x00, 0xb6, 0xd0, 0x68, 0x3e, 0x80,
  0x2f, 0x0c, 0xa9, 0xfe, 0x64, 0x53, 0x69, 0x7a,
]);


/** PDF passwords are PDFDocEncoding (≈ Latin-1), truncated/padded to 32 bytes. */
function padPassword(password: string): Uint8Array {
  const padded = new Uint8Array(32);
  const len = Math.min(password.length, 32);
  for (let i = 0; i < len; i++) padded[i] = password.charCodeAt(i) & 0xff;
  padded.set(PDF_PADDING.subarray(0, 32 - len), len);
  return padded;
}

function concat(...parts: Uint8Array[]): Uint8Array {
  const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let o = 0;
  for (const p of parts) {
    out.set(p, o);
    o += p.length;
  }
  return out;
}

function xorKey(key: Uint8Array, n: number): Uint8Array {
  return key.map((b) => b ^ n);
}

const KEY_LENGTH = 16; // 128-bit

/** Algorithm 3: /O entry. */
function computeO(ownerPw: string, userPw: string): Uint8Array {
  let digest = md5(padPassword(ownerPw || userPw));
  for (let i = 0; i < 50; i++) digest = md5(digest);
  const key = digest.subarray(0, KEY_LENGTH);
  let out = rc4(key, padPassword(userPw));
  for (let i = 1; i <= 19; i++) out = rc4(xorKey(key, i), out);
  return out;
}

/** Algorithm 2: file encryption key. */
function computeKey(userPw: string, o: Uint8Array, p: number, id: Uint8Array): Uint8Array {
  const pBytes = new Uint8Array([p & 0xff, (p >> 8) & 0xff, (p >> 16) & 0xff, (p >>> 24) & 0xff]);
  let digest = md5(concat(padPassword(userPw), o, pBytes, id));
  for (let i = 0; i < 50; i++) digest = md5(digest.subarray(0, KEY_LENGTH));
  return digest.subarray(0, KEY_LENGTH);
}

/** Algorithm 5: /U entry. */
function computeU(key: Uint8Array, id: Uint8Array): Uint8Array {
  let out = rc4(key, md5(concat(PDF_PADDING, id)));
  for (let i = 1; i <= 19; i++) out = rc4(xorKey(key, i), out);
  return concat(out, new Uint8Array(16));
}

/** Algorithm 1: per-object key. */
function objectKey(key: Uint8Array, ref: PDFRef): Uint8Array {
  const n = ref.objectNumber;
  const g = ref.generationNumber;
  const k = md5(concat(key, new Uint8Array([n & 0xff, (n >> 8) & 0xff, (n >> 16) & 0xff, g & 0xff, (g >> 8) & 0xff])));
  return k.subarray(0, Math.min(key.length + 5, 16));
}

function toHex(bytes: Uint8Array): string {
  let s = '';
  for (let i = 0; i < bytes.length; i++) s += bytes[i].toString(16).padStart(2, '0');
  return s;
}

function encryptValue(obj: PDFObject, key: Uint8Array): PDFObject {
  if (obj instanceof PDFString || obj instanceof PDFHexString) {
    return PDFHexString.of(toHex(rc4(key, obj.asBytes())));
  }
  if (obj instanceof PDFDict) {
    for (const [name, value] of obj.entries()) obj.set(name, encryptValue(value, key));
    return obj;
  }
  if (obj instanceof PDFArray) {
    for (let i = 0; i < obj.size(); i++) obj.set(i, encryptValue(obj.get(i), key));
    return obj;
  }
  return obj;
}

/**
 * Encrypt `doc` so that `userPassword` is required to open it. Returns the
 * serialized bytes. The document must not have been encrypted already.
 */
export async function encryptPdf(doc: PDFDocument, userPassword: string, ownerPassword: string): Promise<Uint8Array> {
  // Write pending fonts/images etc. into the context before encrypting.
  await doc.flush();
  const context = doc.context;

  const id = new Uint8Array(16);
  crypto.getRandomValues(id);
  const permissions = -4; // all operations allowed once opened
  const o = computeO(ownerPassword, userPassword);
  const key = computeKey(userPassword, o, permissions, id);
  const u = computeU(key, id);

  for (const [ref, obj] of context.enumerateIndirectObjects()) {
    const k = objectKey(key, ref);
    if (obj instanceof PDFStream) {
      const contents = obj.getContents();
      // Ensures e.g. /Filter /FlateDecode is set for streams pdf-lib encodes lazily.
      obj.updateDict();
      const dict = encryptValue(obj.dict, k) as PDFDict;
      context.assign(ref, PDFRawStream.of(dict, rc4(k, contents)));
    } else {
      encryptValue(obj, k);
    }
  }

  const encryptDict = context.obj({
    Filter: PDFName.of('Standard'),
    V: PDFNumber.of(2),
    R: PDFNumber.of(3),
    Length: PDFNumber.of(KEY_LENGTH * 8),
    O: PDFHexString.of(toHex(o)),
    U: PDFHexString.of(toHex(u)),
    P: PDFNumber.of(permissions),
  });
  context.trailerInfo.Encrypt = context.register(encryptDict);
  const idHex = PDFHexString.of(toHex(id));
  context.trailerInfo.ID = context.obj([idHex, idHex]);

  // Object streams would be created after encryption and are not handled here.
  return doc.save({ useObjectStreams: false, addDefaultPage: false, updateFieldAppearances: false });
}

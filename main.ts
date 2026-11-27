// News Image 26 Nov 2026 — timeline entry ("The Day in Order").
//
// The image is rendered at build time from render.html and shipped in this
// repository as entry.png. This program only validates that shipped image
// (a whole PNG, 1024x1024, at most 1 MiB) and copies it to the output
// directory, so both runs write byte-identical output. Node 22 stdlib only.
import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const SOURCE = join(HERE, 'entry.png');
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const DEST = join(OUT_DIR, 'entry.png');

const MAX_BYTES = 1_048_576;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

if (!existsSync(SOURCE)) fail(`entry.png not found next to main.ts (${SOURCE})`);

const bytes = readFileSync(SOURCE);
if (bytes.length > MAX_BYTES) {
  fail(`entry.png is ${bytes.length} bytes, over the 1 MiB limit`);
}

// PNG signature, then the IHDR chunk: width and height are big-endian
// 32-bit values at bytes 16 and 20.
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (bytes.length < 33 || !bytes.subarray(0, 8).equals(PNG_SIGNATURE)) {
  fail('entry.png is not a PNG file');
}
if (bytes.subarray(12, 16).toString('ascii') !== 'IHDR') {
  fail('entry.png has no IHDR chunk where one is expected');
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  fail(`entry.png is ${width}x${height}, expected 1024x1024`);
}

mkdirSync(OUT_DIR, { recursive: true });
copyFileSync(SOURCE, DEST);

const written = readFileSync(DEST);
const hash = createHash('sha256').update(written).digest('hex');
const size = statSync(DEST).size;
console.log(`wrote ${DEST} (${size} bytes, sha256 ${hash})`);

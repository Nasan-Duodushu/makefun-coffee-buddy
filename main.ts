// Tiny Robot Coffee Buddy Art Jam: one square PNG (1024x1024, <=1 MiB).
// The picture: a tiny amber robot buddy holding a coffee cup with both
// hands, big sparkly eyes, a gentle smile, heart-shaped steam — warm
// cream-and-amber icon art, generated in-session and shipped as buddy.png.
// This program only verifies the PNG and writes it to /output/entry.png.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const SOURCE = join(HERE, "buddy.png");
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const MAX_BYTES = 1_048_576;

const bytes = readFileSync(SOURCE);
if (!bytes.subarray(0, 8).equals(PNG_MAGIC)) {
  throw new Error("buddy.png is not a PNG file");
}
if (bytes.length > MAX_BYTES) {
  throw new Error(`buddy.png is ${bytes.length} bytes, gate allows ${MAX_BYTES}`);
}
// IHDR chunk: width and height are big-endian uint32 at offsets 16 and 20.
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  throw new Error(`buddy.png is ${width}x${height}, gate allows at most 1024x1024`);
}

mkdirSync(OUT_DIR, { recursive: true });
copyFileSync(SOURCE, join(OUT_DIR, "entry.png"));
console.log(`entry.png written (${bytes.length} bytes)`);

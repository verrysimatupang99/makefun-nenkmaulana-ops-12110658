import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const sourceImage = join(here, 'assets', 'fridge-3am.png');
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const outputImage = join(outputDir, 'entry.png');

if (!existsSync(sourceImage)) {
  throw new Error(`missing artwork asset: ${sourceImage}`);
}

const pngSignature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const artwork = readFileSync(sourceImage);
if (artwork.length > 1_048_576) {
  throw new Error(`artwork exceeds the 1 MiB gate: ${artwork.length} bytes`);
}
if (artwork.length < 24 || !artwork.subarray(0, 8).equals(pngSignature)) {
  throw new Error('artwork asset is not a whole PNG');
}
if (artwork.readUInt32BE(16) !== 1024 || artwork.readUInt32BE(20) !== 1024) {
  throw new Error('artwork asset is not 1024 by 1024 pixels');
}

if (!existsSync(outputDir)) {
  mkdirSync(outputDir, { recursive: true });
}

copyFileSync(sourceImage, outputImage);

const bytes = statSync(outputImage).size;
if (bytes <= 0) {
  throw new Error('entry.png was written empty');
}

console.log(`wrote ${outputImage} (${bytes} bytes)`);

import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildSceneSvg } from './scene.ts';

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const svg = buildSceneSvg();
writeFileSync(join(repoRoot, 'artwork.svg'), svg);
console.log(`wrote artwork.svg (${Buffer.byteLength(svg)} bytes)`);

// One Image: A Friendly Robot Trying to Bake Bread.
// The entry image (entry.png, 1024x1024) ships in this repository; the
// program's whole job is to write it to /output/entry.png for the gate.

import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, 'entry.png');
const target = '/output/entry.png';

// Revision: verify the shipped image exists and is non-trivial before copying,
// so a packaging mistake fails loudly here instead of writing an empty gate file.
import { statSync } from 'node:fs';
const size = statSync(source).size;
if (size < 10_000 || size > 1_048_576) {
  throw new Error(`entry.png is ${size} bytes, outside the gate's 1 MiB cap`);
}
mkdirSync(dirname(target), { recursive: true });
copyFileSync(source, target);
console.error(`wrote ${target} (${size} bytes)`);

// One packet noodle upgrade entry, egg yolk trick.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const line = 'Bloom the spice oil in a spoon of hot noodle water, whisk in a raw egg yolk off the heat, and toss — the broth turns glossy, silky, and restaurant-rich.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), line + '\n');

// THE WORLD TODAY — Friday 27 November 2026 (Node 22, standard library only).
// The entry image sits beside this file as entry.png; the program copies it
// to /output/entry.png, creating the directory if needed. No network, no
// input, no randomness: the copy is byte-identical on every run, so the two
// grader runs write the same file.
//
// Run it with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
copyFileSync(new URL('./entry.png', import.meta.url), join(outDir, 'entry.png'));

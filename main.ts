// Byte Golf: swap every adjacent pair on each line.
//
// Each line is read as Unicode code points (spreading a string
// iterates code points, so astral characters stay whole), then
// characters trade places in pairs: positions 0-1, 2-3, and so on.
// An odd-length line keeps its last character where it was, and an
// empty line stays empty.
//
// Input is the single /input/<id>.in; output is /output/<id>.out
// with the same id. MAKEFUN_INPUT_DIR / MAKEFUN_OUTPUT_DIR redirect
// both directories for a local dry run.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

const inputName = readdirSync(inputDir)
  .sort()
  .find((name) => name.endsWith('.in'));
if (!inputName) {
  throw new Error('no .in file in the input directory');
}

const text = readFileSync(join(inputDir, inputName), 'utf8');
const trailingNewline = text.endsWith('\n');
const lines = text.split('\n');
if (trailingNewline) lines.pop();

function swapPairs(line: string): string {
  // Code points, not UTF-16 units: a surrogate pair never splits.
  const chars = [...line];
  for (let i = 0; i + 1 < chars.length; i += 2) {
    const held = chars[i];
    chars[i] = chars[i + 1];
    chars[i + 1] = held;
  }
  return chars.join('');
}

const result =
  lines.map(swapPairs).join('\n') + (trailingNewline ? '\n' : '');

mkdirSync(outputDir, { recursive: true });
writeFileSync(
  join(outputDir, inputName.replace(/\.in$/, '.out')),
  result,
  'utf8',
);

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const word = 'sonder';

function assertEntry(text: string): void {
  const characterCount = [...text].length;
  if (characterCount < 1 || characterCount > 280) {
    throw new Error(`Entry must be 1 to 280 characters; got ${characterCount}.`);
  }
  if (text.trim() !== text || /\s/u.test(text)) {
    throw new Error('Entry must be exactly one word with no whitespace.');
  }
  if (!/^\p{L}+$/u.test(text)) {
    throw new Error('Entry must contain letters only.');
  }
}

assertEntry(word);
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), word, 'utf8');

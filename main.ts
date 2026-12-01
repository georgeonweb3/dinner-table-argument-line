// The Dinner Table Argument Line — make.fun program/v1 entry (Node 22).
// One sentence, one unpopular food opinion, written to /output/entry.txt.
// Gate (sealed scorer): UTF-8 text, 1-180 characters, not only whitespace.
// Brief adds: a single sentence of at most 25 words.

import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Tournament winner (blind rounds + extra-mile bracket, see lane STATUS.md):
// wine-pairing theatre — a fresh angle in a field crowded with salting,
// steak-doneness, soup and turkey takes. Punch lands on the last word.
const LINE =
  "Wine pairing is astrology with a corkscrew: nobody tastes the difference, but everyone defends their glass like a horoscope.";

const MAX_CHARS = 180;
const MAX_WORDS = 25;

function checkGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`gate: ${chars} characters, must be 1..${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate: text is only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("gate: entry must be a single line");
  }
  const words = text.trim().split(/\s+/).length;
  if (words > MAX_WORDS) {
    throw new Error(`brief: ${words} words, must be at most ${MAX_WORDS}`);
  }
  const enders = [...text].filter((c) => c === "." || c === "!" || c === "?").length;
  if (enders !== 1 || !/[.!?]$/.test(text)) {
    throw new Error("brief: entry must be a single sentence");
  }
}

function main(): void {
  checkGate(LINE);
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  // Atomic write: the judge must never read a half-written entry.
  const tmp = join(dir, ".entry.txt.tmp");
  writeFileSync(tmp, LINE, "utf8");
  renameSync(tmp, file);
  // Read back exactly what the judge will read and re-run the gate on it.
  const written = readFileSync(file, "utf8");
  if (written !== LINE) {
    throw new Error("verify: entry.txt does not hold the line exactly");
  }
  checkGate(written);
}

main();

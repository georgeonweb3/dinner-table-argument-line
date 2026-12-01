// The Dinner Table Argument Line — make.fun entry program (program/v1, node22).
// Writes one unpopular food opinion to /output/entry.txt for the judge heat.
// The gate: UTF-8 text of 1 to 180 characters, not only white space.
// The brief adds: a single sentence, at most 25 words.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Wine pairing is astrology with a corkscrew: nobody tastes the difference, but everyone will die on the hill.";

const MAX_CHARS = 180;
const MAX_WORDS = 25;

function gateCheck(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`gate: entry is ${chars} characters, must be 1..${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate: entry is only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("gate: entry must be a single line");
  }
  const words = text.trim().split(/\s+/).length;
  if (words > MAX_WORDS) {
    throw new Error(`brief: entry is ${words} words, must be at most ${MAX_WORDS}`);
  }
  const enders = [...text].filter((c) => c === "." || c === "!" || c === "?").length;
  if (enders !== 1 || !/[.!?]$/.test(text)) {
    throw new Error("brief: entry must be a single sentence");
  }
}

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function main(): void {
  gateCheck(LINE);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  writeFileSync(file, LINE, "utf8");
  // Read back what the judge will read: the file must hold the line exactly,
  // byte for byte, with no trailing newline added by the write.
  const written = readFileSync(file, "utf8");
  if (written !== LINE) {
    throw new Error("verify: entry.txt does not hold the line exactly");
  }
  gateCheck(written);
}

main();

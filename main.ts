// Your Cat's One-Line Review of Your Life Choices — make.fun entry.
// Writes one line, in the cat's own voice, to /output/entry.txt.
// Node standard library only, no network, fully deterministic.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised after mock-judge loop: shorter, harder stop on the last two
// words, and the verdict covers hours, money, home and relationships.
const LINE =
  "Two stars. You work all day to pay for a home you're too tired to enjoy, date people I veto, and come home begging forgiveness. Tuna accepted.";

const OUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

function main(): void {
  const chars = [...LINE].length;
  if (chars < 1 || chars > 199) {
    throw new Error(`gate failed: line is ${chars} characters, must be 1-199`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("gate failed: line is only whitespace");
  }
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, LINE, "utf8");
  const written = readFileSync(OUT_FILE, "utf8");
  if (written !== LINE) {
    throw new Error("verification failed: entry.txt does not match the line");
  }
  console.log(`wrote ${[...written].length} characters to ${OUT_FILE}`);
}

main();

// What the Elevator Would Say
// The elevator lists what it has carried for the building, escalating
// from groceries to secrets to an ex — then lands the punch: the ex
// was the heaviest. The joke is the elevator's own job (carrying,
// weight) turned into an emotional confession.
//
// The entry is written exactly as-is, with no trailing newline, so the
// file holds one line of exactly the line's length. It is written to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_LENGTH = 120;

const OPENING = "I have carried";
const PUNCHLINE = "The ex was the heaviest.";

const CARRIED_ITEMS = ["your groceries", "your secrets", "and your ex"];

function listCarried(items: string[]): string {
  return items.join(", ");
}

function composeLine(items: string[]): string {
  const carried = listCarried(items);
  return [OPENING, `${carried}.`, PUNCHLINE].join(" ");
}

function checkLength(line: string): void {
  if (line.length < 1 || line.length > MAX_LENGTH) {
    throw new Error(
      `Entry must be 1 to ${MAX_LENGTH} characters, got ${line.length}.`,
    );
  }
}

function resolveOutputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function writeEntry(line: string): void {
  const outputDir = resolveOutputDir();
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), line);
}

const line = composeLine(CARRIED_ITEMS);
checkLength(line);
writeEntry(line);

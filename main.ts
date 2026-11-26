// What the Elevator Would Say
// The elevator lists what it has carried for the building, escalating
// from groceries to secrets to an ex — then lands the punch: the ex
// was the heaviest. The joke is the elevator's own job (carrying,
// weight) turned into an emotional confession.
//
// The entry is written exactly as-is, with no trailing newline, so the
// file holds one line of exactly MESSAGE.length characters. It is written
// to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MESSAGE =
  "I have carried your groceries, your secrets, and your ex. The ex was the heaviest.";

const MAX_LENGTH = 120;

if (MESSAGE.length < 1 || MESSAGE.length > MAX_LENGTH) {
  throw new Error(
    `Entry must be 1 to ${MAX_LENGTH} characters, got ${MESSAGE.length}.`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), MESSAGE);

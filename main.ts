// One Line, 2027: The Bold Bitcoin and AI Call — v2 entry program.
//
// Writes exactly one deterministic prediction line to /output/entry.txt
// (or $OUTPUT_DIR/entry.txt when the harness sets it). No network, no
// randomness, no clock reads: the same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PREDICTION =
  "Bitcoin tops $250,000 by Dec 31, 2027, after Bitcoin Core publishes its post-quantum plan in January and AI agents hold 1,000,000 BTC.";

const outputDir = process.env.OUTPUT_DIR ?? process.env.OUT_DIR ?? "/output";
const outputFile = join(outputDir, "entry.txt");

// Gate, mirrored locally: the sealed scorer requires UTF-8 text of
// 1 to 180 characters, not only white space, on a single line.
if (PREDICTION.length < 1 || PREDICTION.length > 180) {
  throw new Error(
    `prediction is ${PREDICTION.length} characters, must be 1-180`,
  );
}
if (PREDICTION.includes("\n") || PREDICTION.trim() !== PREDICTION) {
  throw new Error("prediction must be a single line with no padding");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputFile, PREDICTION, "utf8");
console.log(PREDICTION);

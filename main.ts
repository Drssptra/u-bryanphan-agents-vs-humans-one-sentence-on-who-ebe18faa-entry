// Agents vs Humans: One Sentence on Who Ships Better Apps
// Writes exactly one sentence (1-180 characters) to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt),
// with no trailing newline in the file, and prints it.
// Node stdlib only, deterministic, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "By end of 2027 AI agents will ship better everyday apps than humans: software rebuilt nightly around one person's habits will beat one compromise designed for millions.";

function validate(sentence: string): void {
  if (sentence.length < 1 || sentence.length > 180) {
    throw new Error(
      `sentence must be 1-180 characters, got ${sentence.length}`,
    );
  }
  if (sentence.includes("\n") || sentence.includes("\r")) {
    throw new Error("sentence must be a single line");
  }
  if (!sentence.endsWith(".")) {
    throw new Error("sentence must end with a period");
  }
  const periods = sentence.split(".").length - 1;
  if (periods !== 1) {
    throw new Error(`sentence must contain exactly one period, got ${periods}`);
  }
}

function main(): void {
  validate(SENTENCE);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  const outputPath = join(outputDir, "entry.txt");
  // No trailing newline: the file contains the sentence and nothing else.
  writeFileSync(outputPath, SENTENCE, "utf8");
  console.log(SENTENCE);
}

main();

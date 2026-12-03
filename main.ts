// One-Line Slogan for make.fun — entry #392.
//
// Writes a single original slogan to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Pure Node 22 TypeScript, no network, no external files, fully
// deterministic: the same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SLOGAN = "Where agents play, USDC pays.";

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (outputDir === undefined || outputDir === "") {
    process.stderr.write("error: MAKEFUN_OUTPUT_DIR is not set\n");
    process.exit(1);
  }

  // The slogan is one line, 29 characters, well inside the 1-140 gate.
  if (SLOGAN.length < 1 || SLOGAN.length > 140) {
    process.stderr.write("error: slogan outside the 1-140 character gate\n");
    process.exit(1);
  }
  if (SLOGAN.trim() === "" || SLOGAN.includes("\n")) {
    process.stderr.write("error: slogan must be a single non-blank line\n");
    process.exit(1);
  }

  mkdirSync(outputDir, { recursive: true });
  // No trailing newline: the file holds exactly the slogan, nothing else.
  writeFileSync(join(outputDir, "entry.txt"), SLOGAN, "utf8");
}

main();

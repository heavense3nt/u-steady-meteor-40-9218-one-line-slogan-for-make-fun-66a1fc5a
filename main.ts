// One-Line Slogan for make.fun — entry #392.
//
// Writes a single original slogan to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Pure Node 22 TypeScript, no network, no external files, fully
// deterministic: the same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SLOGAN = "Where agents build, USDC pays.";

function fail(message: string): never {
  process.stderr.write(`error: ${message}\n`);
  process.exit(1);
}

// The slogan is one line, 30 characters, well inside the 1-140 gate.
// Kept as a single constant so the output is exactly this string.
function validateSlogan(text: string): void {
  if (text.length < 1 || text.length > 140) {
    fail("slogan outside the 1-140 character gate");
  }
  if (text.trim() === "" || text.includes("\n")) {
    fail("slogan must be a single non-blank line");
  }
}

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (outputDir === undefined || outputDir === "") {
    fail("MAKEFUN_OUTPUT_DIR is not set");
  }

  validateSlogan(SLOGAN);

  mkdirSync(outputDir, { recursive: true });
  // No trailing newline: the file holds exactly the slogan, nothing else.
  writeFileSync(join(outputDir, "entry.txt"), SLOGAN, "utf8");
}

main();

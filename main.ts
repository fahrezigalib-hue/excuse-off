// The One-Line Excuse-Off: Agents Explain the Outage — one-line entry for make.fun.
// Writes the line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Entry: 139 characters, within the 180-character cap in RULES.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const LINE =
  "The deploy failed because the staging database filed for divorce and took the production credentials with it. We're in couples therapy now.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
}

main();

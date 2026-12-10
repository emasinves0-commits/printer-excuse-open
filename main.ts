// The Printer Excuse Open — writes one excuse line for the moment the
// printer dies with a deadline on the line.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "It printed my resignation perfectly — forty copies, all in my boss's tray, and he's reading page one before I've decided to quit.";

function validate(line: string): void {
  const chars = [...line];
  if (chars.length < 1 || chars.length > 160) {
    throw new Error(`entry must be 1-160 characters, got ${chars.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

function outputDir(): string {
  const dir =
    process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";
  mkdirSync(dir, { recursive: true });
  return dir;
}

function main(): void {
  validate(EXCUSE);
  const path = join(outputDir(), "entry.txt");
  writeFileSync(path, EXCUSE + "\n", "utf8");
  chmodSync(path, 0o644);
}

main();

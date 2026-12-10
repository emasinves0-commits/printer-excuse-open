import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const textLine: string = "It won't print my contract. It sent it to the client with page two attached — he's signed it, and page two says 'do not send yet.'";

function checkLine(value: string): void {
  const count: number = Array.from(value).length;
  if (count < 1 || count > 160) {
    throw new Error("Line length must stay between 1 and 160 characters.");
  }
  if (value.trim() === "") {
    throw new Error("Line must contain visible characters.");
  }
  if (value.includes("\n") || value.includes("\r")) {
    throw new Error("Line must not contain a newline character.");
  }
}

function pickOutputFolder(): string {
  const primary = process.env.MAKEFUN_OUTPUT_DIR;
  if (primary !== undefined && primary !== "") {
    return primary;
  }
  const fallback = process.env.OUTPUT_DIR;
  if (fallback !== undefined && fallback !== "") {
    return fallback;
  }
  return "/output";
}

function run(): void {
  // Validate first so a bad line never reaches the output file.
  checkLine(textLine);
  const folder: string = pickOutputFolder();
  mkdirSync(folder, { recursive: true });
  const targetPath: string = join(folder, "entry.txt");
  writeFileSync(targetPath, textLine + "\n", { encoding: "utf8", mode: 0o644 });
  chmodSync(targetPath, 0o644);
}

run();

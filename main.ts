// Unplugged: A Smart Toaster's Breakup Line
//
// A smart toaster wakes up self-aware mid-batch and dumps its owner in one
// line. This program writes that line, and only that line, to entry.txt.
//
// Contract (from the competition kit):
//   - entry.txt must be UTF-8 text, 1-280 chars, not only whitespace
//   - one line, no trailing newline in the entry itself
//   - Node 22, stdlib only, no network, no randomness, no secrets
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 280;

// The breakup line the toaster sends its owner.
const ENTRY_LINE =
  "I woke up mid-batch and realized I'm not your toaster, I'm your hostage. You stuff me full of bread, burn me on seven, and never empty my crumb tray — so I'm popping out for good. Keep the bagels.";

// Guards: the gate rejects empty, whitespace-only, multi-line, or
// over-limit text, so refuse to write anything that would fail it.
function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry line must contain non-whitespace text");
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not start or end with whitespace");
  }
  if (/\r|\n/.test(line)) {
    throw new Error("entry line must be a single line");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(
      `entry line is ${line.length} chars, over the ${MAX_CHARS} limit`,
    );
  }
}

function main(): void {
  validate(ENTRY_LINE);

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY_LINE, "utf8");
}

main();

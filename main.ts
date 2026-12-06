// One Line, 2027 — u-coral-puffin-64-5894-one-line-2027-20187d89
// Writes a single bold prediction (<=200 chars) to entry.txt.
// Deterministic: no network, no clock, no randomness.
// The entry self-validates before writing: length 1–200 chars, one line,
// not whitespace-only. It fails loudly instead of writing a bad entry.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "By 2027, Bitcoin passes gold's market cap — the digital rock finally outweighs the real one.";

function validateEntry(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(
      `entry must be 1-200 characters, got ${text.length}`,
    );
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be blank or whitespace-only");
  }
}

validateEntry(entry);

const outDir =
  process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");

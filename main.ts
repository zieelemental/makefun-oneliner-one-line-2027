// One Line, 2027 — u-coral-puffin-64-5894-one-line-2027-20187d89
// Writes a single bold prediction (<=200 chars) to entry.txt.
// Deterministic: no network, no clock, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "By 2027, Bitcoin passes gold's market cap — the digital rock finally outweighs the real one.";

const outDir =
  process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");

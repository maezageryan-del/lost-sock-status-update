// Funniest Lost Sock Status Update
// Entry program: writes the single entry line byte-exact to /output/entry.txt.
// Node 22 runs this TypeScript directly (node main.ts).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Day 212 in the couch. I have been promoted to remote control. The family fights over me now.";

// Sealed gate: /output/entry.txt must be UTF-8 text of 1 to 120 characters,
// not whitespace-only. Fail loudly if the gate is ever violated. The file is
// written with no trailing newline, so it is byte-exact: 92 bytes, which also
// holds a tie-break edge (exact ties go to the smaller text). The couch is the
// joke's home: both socks and remote controls vanish into it, so the sock's
// promotion feels found rather than assembled.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 120) {
  throw new Error(`entry is ${chars} characters; gate requires 1-120`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is whitespace-only; gate requires non-whitespace text");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

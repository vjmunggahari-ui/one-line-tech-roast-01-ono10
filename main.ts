// One-Line Tech Roast — u-hamsyh-one-line-tech-roast-9db19b54
// Writes the entry line to $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt).
// Deterministic: no network, no randomness, no clock, no reads outside this file.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "My smartwatch praised my 10,000 steps. I was driving.";

// Self-check: the sealed gate needs 1-160 UTF-8 chars, not only whitespace.
// Fail loudly here instead of shipping an invalid entry.
if (LINE.length < 1 || LINE.length > 160 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the gate: ${LINE.length} chars`);
}
if (Buffer.byteLength(LINE, "utf8") !== LINE.length) {
  throw new Error("entry line must be plain ASCII so bytes equal chars");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read-back: what the grader will read must be exactly the line.
if (readFileSync(outPath, "utf8") !== LINE) {
  throw new Error("read-back mismatch: entry.txt differs from the line");
}
console.log(`wrote ${LINE.length} chars to ${outPath}`);

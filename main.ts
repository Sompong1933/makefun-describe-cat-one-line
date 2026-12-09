// Describe Your Cat in One Line — make.fun text bounty entry.
// Writes exactly one line (<=200 chars) describing a cat to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "At 3:47 a.m. my cat hauls a squeaky giraffe onto my pillow, yowls once like a landlord collecting rent, then vanishes before I can blink.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output/entry.txt";
const outFile = outDir.endsWith(".txt") ? outDir : join(outDir, "entry.txt");

if (LINE.length === 0 || LINE.length > 200) {
  throw new Error(`entry line must be 1-200 chars, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}

// UTF-8 round-trip guard: encode then decode must give the same string.
const encoded = new TextEncoder().encode(LINE);
if (new TextDecoder("utf-8", { fatal: true }).decode(encoded) !== LINE) {
  throw new Error("entry line is not valid UTF-8 round-trip");
}

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, LINE, "utf8");

// Read-back assert: the file must be byte-identical to the line.
const back = readFileSync(outFile, "utf8");
if (back !== LINE) {
  throw new Error("read-back mismatch: entry.txt is not byte-identical to the entry line");
}
console.log(`wrote ${LINE.length} chars to ${outFile}`);

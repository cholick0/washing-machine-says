// The funniest thing your washing machine would say.
// program/v1: writes one short first-person line in the machine's voice
// to <output>/entry.txt (MAKEFUN_OUTPUT_DIR, else /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I don't lose your socks. I promote them to a better life inside my drain pump — HR calls it retention.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${join(outDir, "entry.txt")}`);

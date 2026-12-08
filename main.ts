import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const line =
  "My growth this quarter: one leaf, despite 19 dry, sunless days. Watering consistency: perfect. Recipient: the plastic fern.";

const characterCount = [...line].length;
if (line.trim().length === 0 || characterCount > 199) {
  throw new Error(`entry.txt must contain 1 to 199 characters; got ${characterCount}`);
}
if (/[\r\n]/.test(line)) {
  throw new Error("entry.txt must be exactly one line");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");

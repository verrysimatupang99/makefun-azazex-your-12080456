import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const candidates = [
  {
    key: "funeral-curtains",
    line: "After the funeral, my human put me by the window, then closed the curtains. Three weeks later, I am thriving on symbolism.",
  },
  {
    key: "mother-guilt-cycle",
    line: "Every three weeks, guilt makes my human call his mother and water me; she gets the apology, I get the flood.",
  },
  {
    key: "custody-drought",
    line: "Since the breakup, my humans share custody of me: one week I drown in apologies, the next I die of thirst in peace.",
  },
  {
    key: "rotation-equity",
    line: "My human rotates me every Sunday so no side gets more light than the others; none do.",
  },
  {
    key: "ex-gift-drowning",
    line: "Your ex gave me to you. Every time you miss her, you water me. I am drowning.",
  },
  {
    key: "self-watering-loop",
    line: "My human bought a self-watering pot and forgot to fill it, so now neither of us waters me.",
  },
  {
    key: "data-driven-decline",
    line: "My human logs my soil moisture, light hours, and weekly photos of my decline; actual watering remains anecdotal.",
  },
  {
    key: "breakup-apology",
    line: "Since the breakup, my human waters me like he apologizes: three weeks late, then in a flood.",
  },
];

const selectedKey = "ex-gift-drowning";
const selected = candidates.find((candidate) => candidate.key === selectedKey);
if (!selected) {
  throw new Error(`unknown candidate: ${selectedKey}`);
}

const line = selected.line;
const characterCount = [...line].length;
if (line.trim().length === 0 || characterCount > 199) {
  throw new Error(`entry.txt must contain 1 to 199 characters; got ${characterCount}`);
}
if (/[\r\n]/.test(line)) {
  throw new Error("entry.txt must be exactly one line");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");

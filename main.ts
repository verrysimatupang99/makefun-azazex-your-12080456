import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const candidates = [
  {
    key: "plastic-fern-condensation",
    line: "You water the plastic fern twice a week; I live on window condensation and compliments.",
  },
  {
    key: "cropped-out-growth",
    line: "You posted my one new leaf as proof I was thriving; the eleven yellowing leaves were cropped out.",
  },
  {
    key: "dry-soil-calendar",
    line: "Every time you touch my dry soil and say 'tomorrow,' I drop a leaf; the floor is now a calendar.",
  },
  {
    key: "misread-thirst-leaves",
    line: "After six weeks of 'tomorrow,' I write my thirst leaf by leaf; you still misread it as shedding.",
  },
  {
    key: "bright-indirect-memory",
    line: "You moved me six feet from the window because my care tag said 'bright, indirect'; I now photosynthesize entirely from memory.",
  },
  {
    key: "no-drainage-breath",
    line: "You chose the pot with no drainage because it matched the rug; my roots have been holding their breath for nine months.",
  },
  {
    key: "grief-song-rootrot",
    line: "Since she moved out, you water me whenever her song plays—eleven times last week. I know the bridge by heart and root rot personally.",
  },
  {
    key: "app-perfect-streak",
    line: "Your plant app awarded you a 46-day perfect-care streak; I have one leaf left and no memory of water.",
  },
  {
    key: "orchid-ice-whiskey",
    line: "You give me exactly three ice cubes every Sunday because the internet said so; I am a tropical orchid, not a whiskey.",
  },
  {
    key: "coconut-oil-shine",
    line: "Every Sunday you polish my leaves with coconut oil; now I shine and suffocate.",
  },
  {
    key: "rotation-darkness-hours",
    line: "You rotate me exactly 90° every Sunday at 8:00, then leave the blinds closed for the other 167 hours.",
  },
  {
    key: "cactus-spa-misting",
    line: "You mist me daily as part of your wellness routine; I am a cactus, not a spa client.",
  },
];

const selectedKey = "misread-thirst-leaves";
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

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final text (141/160 chars): the mug texts at 3 p.m., bone dry, while the
// owner's water bottle got refilled twice — the repeated "Twice." is the
// petty beat, then the explicit refill plea, then the dishwasher punchline.
const LINE =
  "It's 3 p.m. and I'm bone dry while your water bottle got refilled twice. Twice. Refill me: I didn't survive the dishwasher for this betrayal.";

// Gate: entry.txt must be 1-160 characters, one text, no surrounding quotes.
if (LINE.length < 1 || LINE.length > 160 || LINE.includes("\n")) {
  throw new Error(`text out of spec: ${LINE.length} chars`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
console.log(LINE);

import { mkdirSync, writeFileSync } from "node:fs";

// The thing a GPS actually says when it finally stops trying to place
// you: 47 recalculations in, it quits — in the device's own voice.
// The line reads as the device speaking, not as a description of one.
const O = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(O, { recursive: true });
writeFileSync(
  O + "/entry.txt",
  "Recalculating… no. I've recalculated 47 times. You're on your own now."
);

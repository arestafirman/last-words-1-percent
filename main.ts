import { mkdirSync, writeFileSync } from "node:fs";

// The Fifth Yes — last words of a phone at 1% battery.
// Writes the entry text byte-identical to /output/entry.txt, no trailing newline.
const entry =
  "1%. I've said yes to 'Are you still watching?' four times tonight — this is the fifth, and I don't have the power to lie again.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");

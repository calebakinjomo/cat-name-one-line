import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Toaster, because as a kitten he slept on the warm toaster every morning until the bread popped up and scared him off.";

const entry = line.replace(/\s+$/, "") + "\n";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");

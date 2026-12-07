import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Toaster, because as a kitten he slept on the warm toaster every morning until the bread popped up and scared him off.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");

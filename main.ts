import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "At 3%, I'm not a phone anymore—I'm a tiny, glowing hostage negotiating for one last text.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");

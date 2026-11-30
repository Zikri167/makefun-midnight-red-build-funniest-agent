import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "My 3 a.m. commit read its own diff at midnight and fainted \u2014 the red badge is just it holding its breath.";

if (line.length < 1 || line.length > 180) {
  throw new Error(`entry must be 1-180 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

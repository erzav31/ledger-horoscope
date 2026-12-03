import { mkdirSync, writeFileSync } from "node:fs";

// One-line wallet horoscope for next week (19 words, <= 140 chars).
// Formula v2: first person, emotional stake, one numbered detail, twist at the end.
const ENTRY =
  "Next week I charge my Ledger after 317 days and brick the only wallet that ever loved me back.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

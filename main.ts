import { mkdirSync, writeFileSync } from "node:fs";

// One-Sentence Moon Restaurant Review: a single-sentence review of a
// restaurant on the Moon, under 240 characters — four stars, a superb
// tasting menu, a dining room with no atmosphere, and the one course
// that never floats away: the bill.
const ENTRY =
  "★★★★☆ — the tasting menu is superb, the dining room has no atmosphere whatsoever, and the only course that never floats away from the table is the bill.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

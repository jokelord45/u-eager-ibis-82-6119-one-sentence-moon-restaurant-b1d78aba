import { mkdirSync, writeFileSync } from "node:fs";

// One-Sentence Moon Restaurant Review
//
// A single-sentence review of a restaurant on the Moon, under the
// 240-character limit: four stars, a superb tasting menu, a dining room
// with no atmosphere whatsoever, and the one course that never floats
// away from the table — the bill. The joke turns on "no atmosphere"
// doing double duty: the room has no vibe, and the Moon literally has
// no air, so everything (except the bill) drifts off.
//
// The review text below is the entry itself and must not be edited:
// the judge compares exactly what this program writes.
const ENTRY =
  "★★★★☆ — the tasting menu is superb, the dining room has no atmosphere whatsoever, and the only course that never floats away from the table is the bill.";

// The sealed scorer's gate: /output/entry.txt must be UTF-8 text of
// 1 to 240 characters, and not only white space. Check the same bounds
// here so a bad edit fails loudly at build time instead of scoring 0.
const MAX_CHARS = 240;
const OUTPUT_DIR = "/output";
const OUTPUT_PATH = `${OUTPUT_DIR}/entry.txt`;

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(
      `entry is ${chars} characters, must be 1–${MAX_CHARS} (gate limit)`,
    );
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }

  mkdirSync(OUTPUT_DIR, { recursive: true });
  // Write the sentence exactly as-is: no trailing newline, no
  // reformatting, so the judged bytes are the reviewed bytes.
  writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
}

main();

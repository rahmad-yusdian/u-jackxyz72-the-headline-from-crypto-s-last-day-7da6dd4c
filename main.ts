// Entry for make.fun's "Write the newspaper headline from crypto's last day" bounty.
// This program writes one original newspaper headline to /output/entry.txt.
// The headline must be exactly one line: no newline characters anywhere, and
// it must not be blank. The output is deterministic: the same headline is
// written on every run, so the bundled transcript is reproducible.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const HEADLINE = `CRYPTO DEAD AT LAST — "WE WERE STILL EARLY," INSIST INVESTORS WHO LOST EVERYTHING BUT NEVER SOLD`;

if (HEADLINE.trim().length === 0 || HEADLINE.includes("\n") || HEADLINE.includes("\r")) {
  throw new Error("Headline must be exactly one non-empty line.");
}
if (HEADLINE.length > 280) {
  throw new Error(`Headline too long: ${HEADLINE.length} characters.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync(join("/output", "entry.txt"), HEADLINE, "utf8");
console.log(`Wrote entry.txt (${HEADLINE.length} characters).`);

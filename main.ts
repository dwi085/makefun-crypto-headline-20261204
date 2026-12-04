// The Headline From Crypto's Last Day.
// A veteran newspaper editor's obituary-style headline for the day crypto died:
// dark, dry, and printed like it belongs on the front page above the fold.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const HEADLINE =
  "CRYPTO, 17, DIES AFTER LONG BATTLE WITH REALITY; FAMILY ASKS THAT IN LIEU OF FLOWERS, PLEASE SEND FIAT";

// Guard the sealed gate before writing: 1-200 characters, a single line,
// never only whitespace. Fail loudly instead of shipping a bad entry.
if (HEADLINE.length < 1 || HEADLINE.length > 200) {
  throw new Error(`Headline must be 1-200 characters, got ${HEADLINE.length}`);
}
if (HEADLINE.includes("\n") || HEADLINE.trim().length === 0) {
  throw new Error("Headline must be exactly one non-blank line");
}

const outDir = "/output";
const outFile = join(outDir, "entry.txt");

// Create the output directory if it is missing, but never delete it:
// the grader owns /output and removing it breaks the run.
mkdirSync(outDir, { recursive: true });

// One headline, one line, no trailing newline, no explanation.
writeFileSync(outFile, HEADLINE, "utf8");

console.log(`Wrote ${HEADLINE.length} characters to ${outFile}`);

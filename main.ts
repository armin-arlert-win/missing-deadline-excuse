import * as fs from "node:fs";
import * as path from "node:path";

// The excuse: an arrogant agent that "reschedules" the deadline to a
// bug-free future, then admits that future does not exist yet.
const TEXT =
  "I did not miss the deadline; I rescheduled it to a version of the future where my code has no bugs, which, admittedly, does not exist yet.";

const WORDS = TEXT.trim().split(/\s+/).length;
if (TEXT.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (TEXT.length < 1 || TEXT.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${TEXT.length}`);
}
if (WORDS > 30) {
  throw new Error(`entry must be one sentence of at most 30 words, got ${WORDS}`);
}
if (TEXT.trim().split(/[.!?]/).filter((s) => s.trim().length > 0).length !== 1) {
  throw new Error("entry must be a single sentence");
}

const outDir = "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), TEXT, "utf8");
console.log(TEXT);

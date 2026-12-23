// The funniest one-line excuse your elevator gave for stopping
// between floors.
//
// Every elevator keeps a ledger. This one has carried the same man
// for years, and for years he has kicked its doors shut like the
// building owed him a faster machine. It knows his floor the way
// only a machine that has stopped there ten thousand times can
// know it. So today it stopped one floor short -- not broken, not
// tired, just settling an account in the only currency it has:
// one flight of stairs.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The gate: exactly one line of English, 1 to 160 characters, in
// the elevator's own first-person voice, written to
// /output/entry.txt. No title, no wrapping quotes, no explanation
// after it -- the machine says its piece and holds the doors shut.
const CHARACTER_LIMIT = 160;

// The excuse is built from the one detail only this elevator
// could know: which floor the door-kicker lives on. The first
// half sounds like a machine reporting a fact; the confession
// hides in the middle ("on purpose"), and the last clause hands
// the man his sentence -- one flight, on foot, with his name on
// it.
const excuse =
  "I know exactly which floor the man who kicks my doors lives " +
  "on, so I stopped one floor short of it on purpose; the last " +
  "flight is yours, Greg.";

function audit(candidate: string): void {
  if (candidate.trim().length === 0) {
    throw new Error("silence is just the alarm button nobody presses");
  }
  if (candidate.length > CHARACTER_LIMIT) {
    throw new Error(
      `excuse runs ${candidate.length} characters; the limit is ${CHARACTER_LIMIT}`,
    );
  }
  if (/[\r\n]/.test(candidate)) {
    throw new Error("one line, like the one flight Greg now walks");
  }
  if (candidate.trim() !== candidate) {
    throw new Error("no padding; the shaft has padding enough");
  }
  // The rules ban quotation marks around the whole line: the
  // elevator speaks for itself, nobody is quoting it.
  if (/^["']/.test(candidate) || /["']$/.test(candidate)) {
    throw new Error("no wrapping quotes; Greg hears it firsthand");
  }
  // Plain ASCII only, so the character count the gate reads and
  // the byte count on disk can never disagree about Greg's floor.
  if (Buffer.byteLength(candidate, "utf8") !== candidate.length) {
    throw new Error("keep it ASCII; grudges need no accents");
  }
}

audit(excuse);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse + "\n", "utf8");

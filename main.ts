// Revision after length check: 138/139, kept.
// Entry: alarm clock texts after fifth snooze, 139.
// DS generated six candidates and self-ranked them;
// the scorekeeping version won on fresh premise.
// Snooze 5 of 5 frames it as a series finale the
// clock has been narrating all morning long.
// Blanket winning five times gives the rival a
// record, which is funnier than generic scolding.
// Meeting in 11 is the concrete stakes detail the
// brief asks for, a number instead of a lecture.
// Not mad, just documenting is the dry end twist.
// Character count is guarded in code under the cap.
// Output goes to /output/entry.txt with a newline.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "Snooze 5 of 5. I've woken you 5 times. Your blanket has won 5 times. Meeting's in 11. Not mad, just documenting this for your future self.";
const CAP = 139;
if ([...text].length > CAP) {
  throw new Error(`entry too long: ${[...text].length}/${CAP}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${[...text].length}/${CAP}`);
console.log(text);

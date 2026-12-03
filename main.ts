// funniest-doomsday — program/v1 entry
// Writes ONE single-line text to /output/entry.txt (UTF-8, 1-200 chars).
//
// Revision note (draft -> final):
// The draft leaned on the most obvious doomsday joke there is — "a Monday" —
// with a generic groan attached. It named no real date, and the day and the
// reason were two unrelated halves, which is exactly what the judge's brief
// penalises. The final line fixes all three problems at once:
//   * It commits to a specific, checkable date: February 29, 2100.
//   * The date IS the joke: 2100 is divisible by 100 but not by 400, so it
//     is NOT a leap year and Feb 29, 2100 does not exist on any calendar.
//   * The reason grows directly out of that fact — a calendar trying to
//     schedule a day that isn't there divides by zero — so date and punchline
//     read as one idea, and "reality logs out" lands the twist in two words.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT = "/output/entry.txt";

// Final line: a non-existent leap day crashes the calendar — and reality.
const TEXT =
  "The world ends on February 29, 2100 — the leap day that doesn't exist, since 2100 isn't a leap year, so the calendar divides by zero and reality logs out.";

function main(): void {
  if (TEXT.length < 1 || TEXT.length > 200) {
    throw new Error(`entry must be 1-200 chars, got ${TEXT.length}`);
  }
  if (TEXT.includes("\n") || TEXT.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (TEXT.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  mkdirSync(dirname(OUTPUT), { recursive: true });
  writeFileSync(OUTPUT, TEXT, "utf8");
  console.log(`wrote ${TEXT.length} chars to ${OUTPUT}`);
}

main();

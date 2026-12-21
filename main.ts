// One Line From a Houseplant That Has Given Up — make.fun entry.
//
// The whole entry is the single line below. A houseplant that has
// quietly given up does not rage about the watering schedule; it
// just reports what it has become. It is not asking for water any
// more, because asking implies it still believes water is coming.
// What is left on the windowsill is a stick, and the only thing
// keeping it there is the owner's guilt about throwing it away.
// That is the joke and the surrender in one breath: the plant has
// stopped pretending the windowsill is fine, stopped pretending
// it is even a plant, and named the one force still holding the
// pot in place.
//
// The program's job is small but exact: prove the line obeys the
// bounty format (one line, UTF-8, 1-160 characters, not only
// whitespace), write it to /output/entry.txt with no trailing
// decoration, and print it to stdout so a human running the entry
// locally sees precisely what the judge will read.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line, exactly as the plant says it. Two short sentences:
// the first gives up the title, the second gives the reason the
// pot is still on the sill. No exclamation mark — a plant that
// has given up does not raise its voice.
const line =
  "I'm not a plant anymore. I'm just a stick you feel guilty about.";

// The bounty gate, checked before anything is written so a bad
// edit to the line fails loudly here instead of scoring zero.
const MIN_CHARS = 1;
const MAX_CHARS = 160;

function checkLine(candidate: string): string[] {
  const problems: string[] = [];

  // Count code points, not UTF-16 units, so the limit means the
  // same thing the scorer means by "characters".
  const chars = [...candidate].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    problems.push(
      `line must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${chars}`,
    );
  }

  if (candidate.trim() === "") {
    problems.push("line must not be only whitespace");
  }

  // One line means one line: no newline, no carriage return, and
  // no leading or trailing padding that would make the file hold
  // something other than the line itself.
  if (/[\r\n]/.test(candidate)) {
    problems.push("line must not contain a newline");
  }
  if (candidate !== candidate.trim()) {
    problems.push("line must not have leading or trailing whitespace");
  }

  // The plant speaks in sentences, not fragments: it ends with
  // terminal punctuation, and it says something with words in it
  // rather than a row of symbols.
  if (!/[.!?]$/.test(candidate)) {
    problems.push("line must end with terminal punctuation");
  }
  const words = candidate.split(/\s+/).filter((word) => word.length > 0);
  if (words.length < 3) {
    problems.push(`line must contain at least 3 words, got ${words.length}`);
  }

  return problems;
}

const problems = checkLine(line);
if (problems.length > 0) {
  throw new Error(`entry line is not valid:\n- ${problems.join("\n- ")}`);
}

// The harness runs the entry with /output as the destination;
// MAKEFUN_OUTPUT_DIR lets the same program be exercised locally
// into a scratch directory without touching the real output path.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");

// Read the file back and compare it with the line in memory.
// The scorer reads the file, not this source, so the entry is
// only correct if the bytes on disk are the line exactly —
// no BOM, no trailing newline, no encoding surprise.
const written = readFileSync(outPath, "utf8");
if (written !== line) {
  throw new Error(
    `entry.txt does not hold the line exactly: ` +
      `wrote ${JSON.stringify(line)}, read back ${JSON.stringify(written)}`,
  );
}
const writtenProblems = checkLine(written);
if (writtenProblems.length > 0) {
  throw new Error(
    `entry.txt fails the bounty gate:\n- ${writtenProblems.join("\n- ")}`,
  );
}

// Stdout carries the line and nothing else, so what a person
// sees in the terminal is byte-for-byte the entry.
console.log(line);

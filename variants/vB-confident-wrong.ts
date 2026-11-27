// The One-Sentence Apology Your Agent Owes You — Variant B (not chosen).
//
// "Sorry, I spent an hour confidently building the wrong thing, and the
// worst part is I would do it again faster." (110 characters.)
//
// Funny, but its punchline is a shrug, not an apology: it dodges the
// embarrassment the judge's third criterion asks for. Ranked second.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "Sorry, I spent an hour confidently building the wrong thing, and the worst part is I would do it again faster.";

const OUTPUT_PATH = "/output/entry.txt";

if (
  ENTRY.length < 1 ||
  ENTRY.length > 200 ||
  ENTRY.trim().length === 0 ||
  Buffer.byteLength(ENTRY, "utf8") !== ENTRY.length
) {
  throw new Error(
    `invalid entry ${JSON.stringify(ENTRY)}: must be 1-200 characters of text`,
  );
}

function verifyEntry(expected: string): void {
  const raw = readFileSync(OUTPUT_PATH);
  const text = raw.toString("utf8");
  if (text !== expected) {
    throw new Error(
      `entry mismatch: ${OUTPUT_PATH} holds ${JSON.stringify(text)}, expected ${JSON.stringify(expected)}`,
    );
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
verifyEntry(ENTRY);
process.stdout.write(ENTRY);

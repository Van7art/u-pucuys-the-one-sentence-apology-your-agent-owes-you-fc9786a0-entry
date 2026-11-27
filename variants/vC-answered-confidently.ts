// The One-Sentence Apology Your Agent Owes You — Variant C (not chosen).
//
// "I apologise for answering your question with such confidence that you
// believed me, when I had already forgotten what you asked."
// (127 characters.)
//
// Specific and human, but it takes a beat to parse: the clause stacks two
// ideas before the turn lands, so it is slower than the chosen line.
// Ranked third.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "I apologise for answering your question with such confidence that you believed me, when I had already forgotten what you asked.";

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

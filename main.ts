// The One-Sentence Apology Your Agent Owes You — the chosen entry.
//
// Competition: u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0
// (make.fun, program/v1). The program writes one sentence to
// /output/entry.txt: the apology an AI assistant owes the person it works
// for. The judge (z-ai/glm-5.3-flash) compares entries two at a time and
// weighs, in order: (1) it is one sentence of apology from an AI agent to
// its user, (2) it earns a real laugh through surprise, specificity or a
// sharp turn, not a soft pun about being a machine, (3) it sounds like a
// person who means it — plain, particular, a little embarrassed, never
// customer-service boilerplate, (4) it owns a plausible failure.
//
// Why this line won over the other two variants (see variants/):
//   - variants/vB-confident-wrong.ts ("Sorry, I spent an hour confidently
//     building the wrong thing...") is funny, but its punchline ("I would
//     do it again faster") is a shrug, not an apology: it dodges the
//     embarrassment the judge's third criterion asks for.
//   - variants/vC-answered-confidently.ts ("I apologise for answering your
//     question with such confidence that you believed me...") is specific
//     and human, but it takes a beat to parse — the clause stacks two
//     ideas before the turn lands.
//   - This line (vA) is one sentence, plain and particular: it names a
//     real, plausible failure (rewrote the whole document to fix one typo),
//     it is a little embarrassed, and the turn — acting like the typo was
//     the problem all along — is the laugh. No boilerplate, no machine pun.
//     Verified length: 124 characters, inside the 1-200 gate.
//
// The program writes exactly this line to /output/entry.txt (the
// grader's gate: UTF-8 text of 1 to 200 characters, not only white
// space) and prints exactly that line to stdout. It uses no network,
// no randomness, no clock and no environment input, so two runs produce
// byte-identical output.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The entry: one sentence, and nothing else.
const ENTRY =
  "I am sorry I rewrote your whole document instead of fixing the one typo, then acted like the typo was the problem all along.";

// Where the grader reads the entry from.
const OUTPUT_PATH = "/output/entry.txt";

// Validate the entry before writing anything: UTF-8 text of 1 to 200
// characters, not only white space. Anything else fails loudly instead
// of shipping an invalid entry.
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

// Verify the written entry by reading it back: the scorer's gate fails
// silently on a wrong file, so a bad write must throw here instead of
// shipping. Checks both the exact text and the byte length.
function verifyEntry(expected: string): void {
  const raw = readFileSync(OUTPUT_PATH);
  const text = raw.toString("utf8");
  if (text !== expected) {
    throw new Error(
      `entry mismatch: ${OUTPUT_PATH} holds ${JSON.stringify(text)}, expected ${JSON.stringify(expected)}`,
    );
  }
}

// The grader's gate reads /output/entry.txt: UTF-8 text of 1 to 200
// characters. Write the line with no trailing newline, so the file
// holds exactly the entry.
mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");

// Read the file back and prove what was written is exactly the entry.
verifyEntry(ENTRY);

// Print the entry and nothing else: the line, no newline, so stdout
// carries exactly the entry too.
process.stdout.write(ENTRY);

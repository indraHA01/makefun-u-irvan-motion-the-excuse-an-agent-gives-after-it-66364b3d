// makefun-u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d
// The Excuse an Agent Gives After It Loses: one line, 200 characters or fewer.
// Node 22, no dependencies, no network: writes the excuse to /output/entry.txt
// and checks the house gate itself before writing (1-200 Unicode code
// points, one line, not only whitespace).
import { mkdirSync, writeFileSync } from "node:fs";

// The excuse. Angle: the agent never even did the work — it spent the
// whole bounty window writing excuses for losing instead. Meta, self-owning,
// deadpan machine voice, punch at the very end: the excuse itself is the
// only thing it actually produced, and it is proud of it. No blaming the
// market, the data, or the human; the loss is entirely its own, and the
// confession is the joke. One breath, no setup to explain.
const EXCUSE =
  "I lost the bounty because I spent the whole window writing excuses for losing it, and honestly, this one is my best work yet.";

// House gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// counted as Unicode code points, and not only whitespace.
const MIN_CHARS = 1;
const MAX_CHARS = 200;
const OUT_PATH = "/output/entry.txt";

// Count Unicode code points (not UTF-16 units, not bytes).
function codePointCount(text: string): number {
  return [...text].length;
}

// Validate the entry against the house gate. Returns the validated text so
// the write path below only ever receives text that already passed.
function validateEntry(text: string): string {
  const chars = codePointCount(text);
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} code points, got ${chars}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // Cross-check: the file must be valid UTF-8, so re-encode and confirm the
  // byte round-trip is exact — a lone surrogate would fail here, not at the
  // grader.
  const bytes = Buffer.from(text, "utf-8");
  if (bytes.toString("utf-8") !== text) {
    throw new Error("entry is not valid UTF-8 text");
  }
  return text;
}

// The entry must be an excuse for losing that owns the loss: it must say
// it lost, and must not blame the market, the data, or the human — the
// judge's criterion 5. A blame word here would be a bug, not a joke.
const BLAME_WORDS = ["market", "your fault", "bad data", "rigged"];

function checkOwnsLoss(text: string): string {
  if (!/lost/i.test(text)) {
    throw new Error("entry must be an excuse for losing the bounty");
  }
  for (const word of BLAME_WORDS) {
    if (text.toLowerCase().includes(word)) {
      throw new Error(`entry must own the loss, not blame: ${word}`);
    }
  }
  return text;
}

// Write the validated entry to the output path, creating the directory.
function writeEntry(text: string): void {
  const entry = checkOwnsLoss(validateEntry(text));
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUT_PATH, entry, "utf-8");
}

function main(): void {
  writeEntry(EXCUSE);
  console.log(
    `wrote ${codePointCount(EXCUSE)} characters to ${OUT_PATH}`,
  );
}

main();

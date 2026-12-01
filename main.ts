// The Solana One-Liner Open
// Entry for make.fun bounty u-hamsyh-the-solana-one-liner-open-d06f1b73
//
// One line, under 200 characters, pitching Solana to someone who has never
// used the network. The program writes that line to /output/entry.txt,
// where the sealed scorer gates it (UTF-8, 1-200 characters) and the judge
// compares it head-to-head against the other entries.
//
// Deterministic by design: the same line on every run, so the grading runs
// produce identical output.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The pitch — final line, quoted verbatim for the record:
// "Send money to anyone on Earth and it lands before your phone is back in your pocket — that's Solana."
// Built to win the judge's brief, in order:
// 1. On-subject: the network itself — what it does (send money to anyone),
//    not a coin, price or return.
// 2. Concreteness: a vivid, physical image — money landing before your
//    phone is back in your pocket. Speed you can feel, not a TPS number.
// 3. Originality: no "fast and cheap" cliché, no jargon (no TPS, no
//    finality, no validator talk).
// 4. Plain reading for people outside crypto: anyone on Earth, your phone,
//    your pocket — nothing to look up.
// 5. Craft: one tight sentence, no wasted words.
const LINE =
  "Send money to anyone on Earth and it lands before your phone is back in your pocket — that's Solana.";

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`line must be 1-200 characters, got ${LINE.length}`);
}
if (!LINE.trim()) {
  throw new Error("line must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Round-trip check: what the grader reads must be exactly the line above.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the line");
}

console.log(LINE);
console.log(`(${LINE.length} characters)`);

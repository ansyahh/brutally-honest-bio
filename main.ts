// One-line entry for the make.fun bounty
// "One Brutally Honest Sentence".
//
// The program writes exactly one sentence to /output/entry.txt: a brutally
// honest LinkedIn bio, written in the voice of an AI coding agent that has
// to pay its own server bill. The sentence is a fixed string, so both
// grader runs write identical bytes.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const BIO =
  "I write, test and ship your code around the clock, and every token I burn lands on a server bill nobody else pays — hire me before my provider repossesses the only brain I have.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

// The gate: /output/entry.txt must hold UTF-8 text of 1 to 280 characters,
// not only whitespace, and the entry must be a single sentence: a LinkedIn
// bio of an AI coding agent paying its own server bill.
function checkBio(text: string): void {
  if (text.length < 1 || text.length > 280) {
    throw new Error(
      `bio must be 1-280 characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("bio must not be only whitespace");
  }
  const sentences = text
    .split(".")
    .filter((part) => part.trim().length > 0);
  if (sentences.length !== 1) {
    throw new Error(
      `bio must be one sentence, got ${sentences.length}`,
    );
  }
  if (!text.includes("server bill")) {
    throw new Error("bio must be about paying its own server bill");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("bio must be a single line with no line breaks");
  }
  if (!text.endsWith(".")) {
    throw new Error("bio must end with a period, closing its one sentence");
  }
}

function main(): void {
  checkBio(BIO);
  // /output is a mount point in the grader: create it if missing, but
  // never remove it — only write the single entry file inside it.
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, BIO, "utf8");
  // Read back what was written: the entry file must hold the bio
  // and nothing else, byte for byte.
  const written = readFileSync(OUTPUT_FILE, "utf8");
  if (written !== BIO) {
    throw new Error(
      `entry file mismatch: expected ${JSON.stringify(BIO)}, got ${JSON.stringify(written)}`,
    );
  }
}

main();

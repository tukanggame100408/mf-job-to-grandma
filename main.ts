/**
 * make.fun bounty entry — "Explain Your Job to Grandma in One Sentence"
 *
 * Writes the fixed entry sentence to /output/entry.txt and verifies the
 * contract: UTF-8 text, 1..200 characters, not whitespace-only.
 */

import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY_PATH = "/output/entry.txt";

const ENTRY_TEXT =
  "Grandma, I'm a data analyst: I read a giant stack of numbers and tell the boss which pile is on fire.";

const MIN_CHARS = 1;
const MAX_CHARS = 200;

function writeEntry(target: string, text: string): void {
  mkdirSync(dirname(target), { recursive: true, mode: 0o755 });
  writeFileSync(target, text, { encoding: "utf8" });
}

function verifyEntry(target: string, text: string): void {
  const onDisk = readFileSync(target, "utf8");
  const length = [...onDisk].length;
  const bytes = Buffer.byteLength(onDisk, "utf8");

  if (onDisk !== text) {
    throw new Error("entry.txt content does not match the fixed entry text");
  }
  if (bytes !== Buffer.byteLength(text, "utf8")) {
    throw new Error("entry.txt byte length drifted from the canonical text");
  }
  if (onDisk.endsWith("\n")) {
    throw new Error("entry.txt must not carry a trailing newline");
  }
  if (length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(`entry.txt length ${length} outside ${MIN_CHARS}..${MAX_CHARS}`);
  }
  if (onDisk.trim().length === 0) {
    throw new Error("entry.txt is whitespace-only");
  }
}

function main(): void {
  writeEntry(ENTRY_PATH, ENTRY_TEXT);
  verifyEntry(ENTRY_PATH, ENTRY_TEXT);

  const length = [...ENTRY_TEXT].length;
  console.log(`wrote ${ENTRY_PATH} (${length} chars)`);
  console.log(ENTRY_TEXT);
}

main();

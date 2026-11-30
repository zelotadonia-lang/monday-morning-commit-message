// The Monday Morning Commit Message — make.fun entry.
//
// Writes one commit-message sentence to /output/entry.txt.
// Gate: UTF-8, 1-200 characters, one line.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "fix: my 6am cron job emailed 12,000 customers \"good morning\" from the CEO's account before I woke up";

function main(): void {
  if (ENTRY.length < 1 || ENTRY.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${ENTRY.length}`);
  }
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", ENTRY, "utf8");
  // Read-back verification: the file on disk must be byte-for-byte
  // identical to ENTRY, otherwise something altered the write.
  const written = readFileSync("/output/entry.txt", "utf8");
  if (written !== ENTRY) {
    throw new Error(
      `read-back mismatch: wrote ${ENTRY.length} chars, file contains ${written.length} chars`,
    );
  }
}

main();

// The Monday Morning Commit Message — make.fun entry (rev2).
//
// Writes one commit-message sentence to /output/entry.txt.
// Gate: UTF-8, 1-200 characters, one line.
//
// Structure: the entry is composed from three clauses, validated as one
// line by a single gate regex, then written and verified by read-back.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const CLAUSES = [
  'fix: the migration added a "deleted" column to users,',
  "backfilled it true for all 41,208 of them,",
  "and the welcome email thanked them for leaving",
] as const;

const GATE = /^[^\r\n]{1,200}$/;

function buildEntry(): string {
  return CLAUSES.join(" ");
}

function validate(entry: string): void {
  if (!GATE.test(entry)) {
    throw new Error(
      `entry must be one line of 1-200 characters, got ${entry.length} chars`,
    );
  }
}

function writeEntry(entry: string): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", entry, "utf8");
}

function verify(entry: string): void {
  // Read-back verification: the file on disk must be byte-for-byte
  // identical to ENTRY, otherwise something altered the write.
  const written = readFileSync("/output/entry.txt", "utf8");
  if (written !== entry) {
    throw new Error(
      `read-back mismatch: wrote ${entry.length} chars, file contains ${written.length} chars`,
    );
  }
}

const entry = buildEntry();
validate(entry);
writeEntry(entry);
verify(entry);

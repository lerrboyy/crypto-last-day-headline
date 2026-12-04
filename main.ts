// The Headline From Crypto's Last Day
// make.fun bounty: u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c
//
// The entry is a single newspaper headline, written by a program that
// derives it from the grounded facts of the obituary it reports:
// crypto was born with Bitcoin in 2009 and dies in 2026, aged 17.
// The headline reports the death in the first clause and, in the second,
// the two institutional gestures of the day: the exchanges lower their
// flags in respect — and raise their withdrawal fees one last time.

import {
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// --- The facts the headline reports -------------------------------------

const SUBJECT = "CRYPTO";
const BORN_YEAR = 2009; // Bitcoin's genesis block
const FINAL_YEAR = 2026; // crypto's last day
const AGE_AT_DEATH = FINAL_YEAR - BORN_YEAR; // 17

// The two gestures of the exchanges on the last day: the solemn one,
// then the one that undercuts it.
const SOLEMN_GESTURE = "LOWER FLAGS";
const PARTING_GESTURE = "RAISE WITHDRAWAL FEES ONE LAST TIME";

// --- Compose the headline -----------------------------------------------

const deathClause = `${SUBJECT} DIES AT ${AGE_AT_DEATH}`;
const gesturesClause = `EXCHANGES ${SOLEMN_GESTURE}, ${PARTING_GESTURE}`;
const headline = `${deathClause}; ${gesturesClause}`;

// --- Validate against the gate ------------------------------------------

if (headline.length < 1 || headline.length > 200) {
  throw new Error(
    `headline must be 1-200 characters, got ${headline.length}`,
  );
}
if (headline.trim().length === 0) {
  throw new Error("headline must not be only whitespace");
}

// --- Write it out -------------------------------------------------------

// Clear only the contents of the output directory, never the directory
// itself: on the grader it is a mount point.
mkdirSync(OUTPUT_DIR, { recursive: true });
for (const entry of readdirSync(OUTPUT_DIR)) {
  rmSync(join(OUTPUT_DIR, entry), { recursive: true, force: true });
}

writeFileSync(OUTPUT_FILE, headline, "utf8");

// Read the file back and confirm what landed on disk is byte-identical
// to the headline we validated: a partial or altered write must fail
// loudly here instead of shipping a broken entry.
const written = readFileSync(OUTPUT_FILE, "utf8");
if (written !== headline) {
  throw new Error(
    `written entry differs from headline: ${JSON.stringify(written)}`,
  );
}

console.log(`wrote ${headline.length} chars to ${OUTPUT_FILE}`);
console.log(headline);

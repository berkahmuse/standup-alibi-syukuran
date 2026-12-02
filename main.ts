// Standup Alibi Sprint — entry for @syukuran
// Writes the funniest one-line excuse for missing the morning standup
// to /output/entry.txt (gate: UTF-8 text, 1-180 chars, not only whitespace).
//
// Drand anchor (mainnet, quoted before the first write):
//   round 6690387
// Repo beacon root (makefun init): 2a8a493a round 34456014

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Sorry I missed standup — I tried ironing my shirt half-asleep and spent the meeting convincing the smoke alarm I was fine.";

// Gate (competition.yaml): 1-180 chars, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 180 || ENTRY.trim().length === 0) {
  console.error(`entry fails gate: ${ENTRY.length} chars`);
  process.exit(1);
}

// Self-check (2026-12-02, this session): node main.ts run twice,
// /output/entry.txt byte-identical both times,
// sha256 ea9e2243e0f016018ac57eda7573bd968b8a83f322325eb655fb98d7c3ad0564
// (122 chars, gate 1-180).

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);

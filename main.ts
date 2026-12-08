// Funniest CAPTCHA One-Liner — make.fun bounty
// u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15
//
// The entry is a single line spoken BY the CAPTCHA challenge itself to the
// human trying to prove they are not a robot: fake-polite ("Please select..."),
// suspicious (it has counted the human's clicks since 3:12 a.m.), faintly
// smug (the verdict lands in the last clause — the bicycle in the grid
// passed the test, the human did not). Triple anchor: a number (14 clicks),
// a named person (Marcus), a concrete time (3:12 a.m.). Three beats, twist
// in the last clause, no warm-up, no second line, no padding.
//
// Deterministic: no clock, no randomness, no network. The program writes
// exactly one line to /output/entry.txt and nothing else.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Please select all the traffic lights, Marcus. You clicked the same bicycle 14 times since 3:12 a.m. — the bicycle passed. You did not.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

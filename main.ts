// make.fun bounty: "Call the Bitcoin number"
//
// Writes the single-line entry text to /output/entry.txt with one trailing
// newline. The text below is the whole entry: one definite Bitcoin price
// number for 00:00 UTC on 8 December 2026, plus one sentence of reasoning.

import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "$45,400 — short-covering after Friday's record $4B realized-loss day lifts BTC ~3% from Sunday's $44,000 to the $45,400 midpoint of Friday's $48,100-to-$42,700 crash, and $1.25B of Thu-Fri ETF outflows plus the Dec 9 Fed decision stop it there.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");

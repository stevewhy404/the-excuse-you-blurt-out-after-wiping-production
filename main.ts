// The Excuse You Blurt Out After Wiping Production
//
// A make.fun entry (u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae).
// The program writes ONE line to /output/entry.txt: the excuse a developer
// blurts out in the first second after deleting the production database.
// The gate requires 1-140 UTF-8 characters, not whitespace-only, so the
// program checks its own line before writing it.
//
// Node 22, standard library only. No network, no input files, no secrets.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The excuse, spoken the instant the production database is gone.
const EXCUSE =
  "Relax, I was connected to staging — unless staging has 2.4 million real users, live payments, and our CEO's account.";

if (EXCUSE.length < 1 || EXCUSE.length > 140 || EXCUSE.trim().length === 0) {
  console.error(`entry must be 1-140 non-blank chars, got ${EXCUSE.length}`);
  process.exit(1);
}

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, EXCUSE, "utf8");
console.log(`wrote ${EXCUSE.length} chars to ${out}`);

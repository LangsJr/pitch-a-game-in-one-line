import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "LAST SAVE POINT: you're the last checkpoint in a dying RPG - every hero who finds you begs to be remembered, and you choose who retries.";

// The gate only accepts 1 to 140 characters: fail loudly instead of
// writing an entry the judge never sees.
if (PITCH.length < 1 || PITCH.length > 140) {
  throw new Error(`pitch must be 1-140 characters, got ${PITCH.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PITCH, "utf8");

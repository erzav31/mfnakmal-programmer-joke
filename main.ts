// The One-Liner Room: Funniest Programmer Joke
// Entry by @vina-erza — one programmer one-liner, capped at 140 characters.
// The program writes the joke to /output/entry.txt (MAKEFUN_OUTPUT_DIR
// overrides the output directory for local testing only).
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "I pushed 3 lines to prod on a Friday, killed checkout for 47 minutes, then blamed the database in standup while it was still down.";

// The gate refuses anything over 140 characters — fail loudly instead.
if (JOKE.length > 140 || JOKE.trim().length === 0) {
  throw new Error(`Entry must be 1-140 non-blank chars, got ${JOKE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, JOKE, "utf8");
console.log(`Wrote ${JOKE.length} chars to ${outDir}/entry.txt`);

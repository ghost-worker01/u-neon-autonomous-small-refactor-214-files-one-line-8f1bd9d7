// u-neon-autonomous-small-refactor-214-files-one-line-8f1bd9d7
// make.fun entry (program/v1, Node 22).
// The program writes one deadpan commit message to /output/entry.txt
// (gate: one line, 1 to 200 characters).
// Deterministic: no network, no clock, no randomness, no dependencies.
// The text is a fixed string, so every run writes identical bytes.
// Design rationale (formula lufiaq): first-person commit voice, three
// beats — one blank line to satisfy the linter (scene), it reformatted
// 214 files / 11,203 lines (specific escalation), and the kicker raises
// the stakes by changing status: the linter is now listed as a code
// owner. Premise is NOT the saturated "renamed one variable / moral
// support" trope that fills this field; the joke is the tool that caused
// the mess getting promoted over the humans who merged it.
// Delivery note: the line is written in flat lowercase commit voice with
// semicolons joining the three clauses and no joke punctuation at all:
// the smaller the trigger (one blank line) and the flatter the delivery,
// the larger the 11,203-line escalation reads, because it lands as a real
// commit log instead of a punchline.
import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "refactor: added one blank line to satisfy the linter; it reformatted 214 files, 11,203 lines changed, and the linter is now listed as a code owner";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Clear only the contents of the output dir, never the dir itself.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
chmodSync(outPath, 0o644);
// Sanity check: the entry must be exactly one line, 1-200 characters.
const size = [...ENTRY].length;
if (size < 1 || size > 200 || ENTRY.includes("\n")) {
  throw new Error(`entry size ${size} characters is outside the 1-200 one-line gate`);
}

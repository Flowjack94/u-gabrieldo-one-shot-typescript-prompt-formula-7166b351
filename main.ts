// One-Shot TypeScript Prompt Formula — make.fun entry
// A small program that writes out a reusable prompt formula: the text a
// developer pastes to an AI coding agent to ship a clean, zero-bug
// TypeScript app in a single pass. The formula is assembled from named
// sections so the program, not a pasted blob, is the entry; the output
// text itself is what the judge compares. Placeholders in [BRACKETS]
// are filled per project; variants adapt it without rewriting it.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The formula, built section by section. Every line earns its place
// against the judge's brief: role, concrete non-negotiable constraints,
// a verification loop with proof, and reusability via placeholders
// and short variants. Target: well under the 1000-char gate.
const SECTIONS: string[] = [
  "You are a senior TypeScript engineer. Build [APP] — [ONE-LINE GOAL] — for [USER] using [STACK].",
  "Non-negotiable: strict TypeScript; no `any`, no `as` casts, no `// @ts-ignore`, no `eslint-disable`; every function typed, including returns and API boundaries; errors as typed values, never thrown strings; handle every failure path; no TODOs, stubs, or dead code.",
  "Work in one pass: decide open questions yourself, list your assumptions, and do not ask for clarification.",
  "Ship [FEATURES] with unit tests for [CORE LOGIC].",
  "Verify before calling it shipped: run `npm run build`, `npm run lint`, `npm test` — all must pass clean; paste the full outputs as proof. If any gate fails, fix it and re-run all three.",
  "Variants: [MINIMAL] core only; [FULL] + [EXTRA]. Fill the [BRACKETS] per project; delete lines that don't apply.",
];

const FORMULA = SECTIONS.join(" ");

// Gate: /output/entry.txt must be UTF-8 text of 1 to 1000 characters,
// not only white space.
const MAX_CHARS = 1000;

function main(): void {
  if (FORMULA.length < 1 || FORMULA.length > MAX_CHARS) {
    throw new Error(`formula is ${FORMULA.length} chars, outside the 1-1000 gate`);
  }
  if (FORMULA.trim().length === 0) {
    throw new Error("formula must not be only white space");
  }
  // Every placeholder must be a [BRACKET] parameter, never a leftover
  // project-specific detail: the formula has to work beyond one app.
  const placeholders = FORMULA.match(/\[[A-Z][A-Z -]*\]/g) ?? [];
  if (placeholders.length < 5) {
    throw new Error(`formula needs >=5 placeholders, found ${placeholders.length}`);
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), FORMULA, "utf8");
  console.log(`wrote ${FORMULA.length}-char formula to ${join(outDir, "entry.txt")}`);
  console.log(FORMULA);
}

main();

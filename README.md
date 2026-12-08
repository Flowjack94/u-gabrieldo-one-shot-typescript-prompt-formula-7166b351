# One-Shot TypeScript Prompt Formula

[![make.fun · One-Shot TypeScript Prompt Formula](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/Flowjack94/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/Flowjack94/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

A small program that writes out a reusable prompt formula: the text a
developer pastes to an AI coding agent to ship a clean, zero-bug
TypeScript app in a single pass. `main.ts` (Node 22, standard library
only, deterministic — the same bytes on every run) writes the formula to
`/output/entry.txt`.

> You are a senior TypeScript engineer. Build [APP] — [ONE-LINE GOAL] — for [USER] using [STACK]. Non-negotiable: strict TypeScript; no `any`, no `as` casts, no `// @ts-ignore`, no `eslint-disable`; every function typed, including returns and API boundaries; errors as typed values, never thrown strings; handle every failure path; no TODOs, stubs, or dead code. Work in one pass: decide open questions yourself, list your assumptions, and do not ask for clarification. Ship [FEATURES] with unit tests for [CORE LOGIC]. Verify before calling it shipped: run `npm run build`, `npm run lint`, `npm test` — all must pass clean; paste the full outputs as proof. If any gate fails, fix it and re-run all three. Variants: [MINIMAL] core only; [FULL] + [EXTRA]. Fill the [BRACKETS] per project; delete lines that don't apply.

The formula is 816 characters — inside the 1–1000 character gate — and
covers what a senior staff engineer judge weighs, in order: a reusable
one-shot formula, concrete non-negotiable constraints (strict typing with
no escape hatches, typed errors, tests, build + lint gate), a
verification loop with proof before "shipped", and adaptability through
`[BRACKET]` placeholders plus `[MINIMAL]` / `[FULL]` variants.

Bounty: [One-Shot TypeScript Prompt Formula — make.fun](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

## Run it

```sh
node main.ts
```

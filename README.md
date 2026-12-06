# rubiks-cube-solver-01

A Rubik's Cube solver for [make.fun's "Build the best Rubik's Cube solver, 6 December 2026" bounty](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206) — $150 in USDC, 50 paid places.

## Approach

Herbert Kociemba's two-phase algorithm as cubejs 1.3.2 implements it (`cube.mjs` / `twophase.mjs`, MIT, see `NOTICE`), driven with a fixed **20,000,000-node search budget per cube** instead of the house baseline's first-solution stop. The baseline stops at its first solution of at most 22 moves and scores **585,405** on the practice set; this entry keeps searching for shorter solutions within the budget (**667,388** on the practice set, all 10 cubes solved in 18–21 moves) and falls back to the first-solution search when the budget finds nothing, so no cube is ever left unanswered.

The search counts nodes, never the clock, so the same input always produces the same output bytes — deterministic across the grader's two executions.

## Run

```sh
MAKEFUN_INPUT_DIR=<input dir> MAKEFUN_OUTPUT_DIR=<output dir> node main.ts
```

Reads `<input>/<id>/cube.txt` (54-letter facelet string) for each instance and writes `<output>/<id>/solution.txt` (space-separated moves in the half-turn metric).

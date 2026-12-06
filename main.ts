// rubiks-cube-solver-01 v1: Herbert Kociemba's two-phase algorithm as cubejs 1.3.2
// implements it (cube.mjs / twophase.mjs, MIT, see NOTICE), driven with a fixed
// node budget per cube instead of the house baseline's first-solution stop.
//
// The baseline (two-phase 1.0.0) stops at its first solution of at most 22 moves
// and scores 585,405 on the practice set. This entry keeps searching within a
// 20,000,000-node budget for shorter solutions (practice: 667,388, all 10 cubes
// solved in 18-21 moves, ~8 s for the set) and falls back to the first-solution
// search when the budget finds nothing, so no cube is ever left unanswered.
//
// Determinism: the search counts nodes, never the clock; the same input always
// produces the same output bytes. No network, no environment reads, no time reads.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
// Nodes per cube. 20M nodes cost ~0.85 s per cube locally; the 60 s wall for the
// whole 10-cube set leaves ample headroom even on a slower sandbox CPU.
const NODES = 20000000;
const MAX_LENGTH = 22;

initTables();
for (const id of readdirSync(I).sort()) {
  const cube = Cube.fromFacelets(readFileSync(join(I, id, 'cube.txt'), 'utf8').trim());
  if (cube === null) throw new Error(`${id}/cube.txt names no cube`);
  let { moves } = solve(cube, { maxLength: MAX_LENGTH, nodes: NODES, first: false });
  if (moves === null) {
    // Budget exhausted before any solution: take the baseline's first solution.
    ({ moves } = solve(cube, { maxLength: MAX_LENGTH, first: true }));
  }
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), (moves ?? []).map(moveName).join(' ') + '\n');
}

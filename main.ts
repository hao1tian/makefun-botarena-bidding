// Deterministic BotArena bidding strategy.
//
// Rule: each moment gives "order size ceiling capacity seat".
//   cost = 3 * size (points per capacity unit).
// A valid bid exists only when size <= capacity AND ceiling > cost.
//   - If no valid bid exists, answer `pass`.
//   - Otherwise bid one above the cost plus half the headroom between the
//     cost and the ceiling, rounded down. The choice depends only on the
//     five input numbers, so two runs on the same file write identical bytes
//     (no Math.random, no clock seed).
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const COST_PER_UNIT = 3;

function solve(inputPath: string, outputPath: string): void {
  const text = readFileSync(inputPath, 'utf8');
  const lines = text.split('\n');
  const n = Number(lines[0]);
  const out: string[] = [];

  for (let i = 1; i <= n; i++) {
    const parts = lines[i].trim().split(/\s+/).map(Number);
    const size = parts[1];
    const ceiling = parts[2];
    const capacity = parts[3];

    const cost = COST_PER_UNIT * size;
    const canAfford = size <= capacity;
    const roomAboveCost = ceiling > cost;

    if (!canAfford || !roomAboveCost) {
      out.push('pass');
      continue;
    }

    const bid = cost + 1 + Math.floor((ceiling - cost - 1) / 2);
    out.push(String(bid));
  }

  writeFileSync(outputPath, out.join('\n') + '\n');
}

const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const inputFile = process.argv[2];
const outputFile = process.argv[3];

if (inputFile && outputFile) {
  solve(inputFile, outputFile);
} else {
  // The grader runs the entry once per case with the case's <id>.in in the
  // input directory and no argv, so scan the directory for the single input.
  const entries = readdirSync(inputDir).filter((name) => name.endsWith('.in'));
  const first = entries[0];
  solve(join(inputDir, first), join(outputDir, first.replace(/\.in$/, '.out')));
}

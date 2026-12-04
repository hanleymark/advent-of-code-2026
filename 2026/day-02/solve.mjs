//cSpell:ignore colours colour roygbv
import { readFileSync } from 'node:fs';

function part1(lines) {
  const lineString = lines[0];
  let total = 0;
  let letterFrom = 'r';
  for (let letterTo of lineString) {
    total += getSteps(letterFrom, letterTo);
    letterFrom = letterTo;
  }
  return total;
}

function part2(lines) {
  
  return 'Pending';
}

function getSteps(from, to) {
  const colours = "roygbv";
  const fromIndex = colours.indexOf(from);
  const toIndex = colours.indexOf(to);

  if (fromIndex === -1 || toIndex === -1) {
    throw new Error(`Colour letter not allowed: ${from}, ${to}`);
  }

  const steps = (toIndex - fromIndex + 5) % 6 + 1;
  return steps;
}

const input = process.argv[2] ?? new URL('./input.txt', import.meta.url);
let raw;
try {
  raw = readFileSync(input, 'utf8');
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
  console.error('Input file missing. Save input.txt next to solve.mjs or pass a file path.');
  process.exit(1);
}
const lines = raw.replace(/\r\n/g, '\n').replace(/\n$/, '').split('\n');

console.log('Part 1 answer:', part1(lines));
console.log('Part 2 answer:', part2(lines));


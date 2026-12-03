import { readFileSync } from 'node:fs';

function part1(lines) {
  const freqs = {};
  lines.forEach(item => {
    freqs[item] = !!freqs[item] ? freqs[item] + 1 : 1;
  });
  const sorted = Array.from(freqs).sort((a, b) => a - b);
  console.log("sorted", sorted);
  return 'pending';
}

function part2(lines) {
  // Write your Part 2 solution here when ready.
  return 'pending';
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

console.log('Part 1:', part1(lines));
console.log('Part 2:', part2(lines));

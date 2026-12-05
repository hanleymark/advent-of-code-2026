//cSpell:ignore freqs
import { readFileSync } from 'node:fs';

// 
function part1(lines) {
  const freqs = compileFrequencies(lines);
  // Sort the items descending so the first three are the top three
  const sorted = sortFrequencies(freqs, false);
  const answer = sorted[0][0] * sorted [1][0] * sorted[2][0];
  return answer;
}

function part2(lines) {
  const freqs = compileFrequencies(lines);
  // Sort the items ascending so the first three are the bottom three
  const sorted = sortFrequencies(freqs);
  // Multiply the top three item counts in the sorted array
  const answer = sorted[0][0] * sorted[1][0] * sorted[2][0];
  return answer;
}

// Returns js object with frequencies of each number in lines array
function compileFrequencies(lines) {
  const freqs = {};
  lines.forEach((item) => {
    freqs[item] = freqs[item] ? freqs[item] + 1 : 1;
  });
  return freqs;
}

// Receives a frequencies object, turns it into an array, sorts it and returns it
// Optional ascending parameter - true for ascending, false for descending (default)
function sortFrequencies(freqs, ascending = true) {
  const sorted = Object.entries(freqs).sort((a, b) => {
    return ascending
      ? a[1] - b[1]
      : b[1] - a[1];
  });
  return sorted;
}

// --------------------------------------------------------------------------------------------------------------------------
// Boilerplate Advent of Code set up. Reads input.txt (or file specified on command line) and calls part1 and part2 functions
// --------------------------------------------------------------------------------------------------------------------------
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

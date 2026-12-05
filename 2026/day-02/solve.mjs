//cSpell:ignore colours colour roygbv
import { readFileSync } from 'node:fs';

const colours = "roygbv";

// Use index of letter in colours string to find the distance between the letters
function part1(lines) {
  const lineString = lines[0];
  let total = 0;
  // We will start at r (red)
  let letterFrom = 'r';
  for (let letterTo of lineString) {
    total += getSteps(letterFrom, letterTo);
    letterFrom = letterTo;
  }
  return total;
}

// Roll colours depending on the start letter, then sort an array of the map letters using their position in the rolledColours
function part2(lines) {
  const lineString = lines[0];
  const letterArray = [...lineString];
  const rolledColours = rollColours('r');
  const sortedLetters = letterArray.sort((a, b) => {
    return rolledColours.indexOf(b) - rolledColours.indexOf(a)
  }).join('');

  let total = 0;
  let letterFrom = "r";
  for (let letterTo of sortedLetters) {
    total += getSteps(letterFrom, letterTo);
    letterFrom = letterTo;
  }
  return total;
}

// Find number of steps from 'from' letter to 'to' letter
function getSteps(from, to) {
  const fromIndex = colours.indexOf(from);
  const toIndex = colours.indexOf(to);

  // Check letter exists in colours string
  if (fromIndex === -1 || toIndex === -1) {
    throw new Error(`Colour letter not allowed: ${from}, ${to}`);
  }

  // Use modulo arithmetic to wrap to the string end if 'to' is left of 'from'
  const steps = (toIndex - fromIndex + 5) % 6 + 1;
  return steps;
}

// Used for sorting the colours in the input.txt map
// If we start with 'r' (red) then it needs to be at the end of the string (oygbvr) for sorting to work
function rollColours(startLetter) {
  const startIndex = (colours.indexOf(startLetter) + 1) % colours.length;
  let i;
  let rolledColours = '';
  for (i = startIndex; i < colours.length; i++) {
    rolledColours += colours[i];
  }
  if (startIndex > 0) {
    for (i = 0; i < startIndex; i++) {
      rolledColours += colours[i];
    }
  }
  return rolledColours;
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

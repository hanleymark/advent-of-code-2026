//cSpell:ignore 
import { readFileSync } from 'node:fs';

function part1(lines) {

  return 'Pending';
}
/*
1. Work through lines from top to bottom
2. Within each line, work through nodes from left to right
3. When you hit a tree, get the next tree and check the other corners
4. Push the second tree on to the check 'stack' so it gets checked too
5. Stop at line end and move to the next line
6. Go all the way to the penultimate line

Required: Recursive solve function? Check square function.
*/

function part2(lines) {
  return 'Pending';
}

function isSquare(topL, topR, lines) {
  const sideLength = topR.x - topL.x;
  const bottomL = Point(topL.x, topL.y + sideLength);
  const bottomR = Point(topR.x, bottomL.y);

  if (bottomL.y > lines.length) {
    return false;
  }

  console.log(
    `Top L: ${JSON.stringify(topL)} = ${lines[topL.y][topL.x]}`,
    `Top R: ${JSON.stringify(topR)} = ${lines[topL.y][topL.x]}`,
    `Bot L: ${JSON.stringify(bottomL)} = ${lines[bottomL.y][bottomL.x]}`,
    `Bot R: ${JSON.stringify(bottomR)} = ${lines[bottomR.y][bottomR.x]}`
  );
  return lines[bottomL.y][bottomL.x] === '#' && lines[bottomR.y][bottomR.x] === '#';
}

function Point(x, y) {
  return {
    x: x,
    y: y
  };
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

const map = [
  '#.#..#',
  '......',
  '#.##..',
  '......',
  '......',
  '#..#.#'
];

console.log(isSquare({x: 0, y: 0}, {x: 2, y: 0}, map));
console.log(isSquare({x: 0, y: 0}, {x: 5, y: 0}, map));
console.log(isSquare({x: 0, y: 3}, {x: 5, y: 3}, map));
console.log(isSquare({x: 0, y: 2}, {x: 2, y: 2}, map));
console.log(isSquare({x: 0, y: 2}, {x: 3, y: 2}, map));

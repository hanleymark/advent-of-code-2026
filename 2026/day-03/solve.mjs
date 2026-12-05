//cSpell:ignore 
import { readFileSync } from 'node:fs';

function part1(lines) {
  let totalSquares = 0;
  // We will use x and y to denote the position in the grid
  // Iterate through lines of the tree map
  for (let y = 0; y < (lines.length - 1); y++) {
    const trees = getTrees(lines[y]);
    totalSquares += countSquares(trees, y, lines);
  }
  return totalSquares;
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

// Function takes top left and right trees and checks if they have matching bottom left and right trees to make a square
function isSquare(topL, topR, lines) {
  const sideLength = topR.x - topL.x;
  const bottomL = Point(topL.x, topL.y + sideLength);
  const bottomR = Point(topR.x, bottomL.y);
  if (bottomL.y >= lines.length) {
    return false;
  }
  return lines[bottomL.y][bottomL.x] === '#' && lines[bottomR.y][bottomR.x] === '#';
}

// Function to recursively iterate through tree coordinates in a line and count those with matching bottom L and R trees
function countSquares(trees, y, lines, total = 0) {
  if (trees.length > 1) {
    const [tree1, tree2] = trees;
    if(isSquare(Point(tree1, y), Point(tree2, y), lines)) {
      total += 1;
      console.log(`*** Tree found for ${tree1} and ${tree2} in line ${y} ***`)
    }
    return countSquares(trees.slice(1), y, lines, total);
  }
  return total;
}

// Function returns array of indices of all trees in string
function getTrees(str) {
  const strArray = [...str];
  const trees = strArray.reduce((a, c, i) => {
    if (c === '#') {
      a.push(i);
    }
    return a;
  }, []);
  return trees;
}

// Struct for x,y pair to store tree locations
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

const grid1 = [
  ".##..",
  ".##.#",
  ".....",
  "#.##.",
  "..##."
];

const grid2 = [
  "#.#.#",
  ".....",
  "#.#.#",
  ".....",
  "#.#.#"
];

const grid3 = [
  "#####",
  "#####",
  "#####",
  "#####",
  "#####"
];

//console.log('Part 1 answer:', part1(grid1));
console.log('Part 1 answer:', part1(grid2));
//console.log('Part 1 answer:', part1(grid3));

console.log('Part 2 answer:', part2(lines));



// console.log(isSquare({x: 0, y: 0}, {x: 2, y: 0}, map));
// console.log(isSquare({x: 0, y: 0}, {x: 5, y: 0}, map));
// console.log(isSquare({x: 0, y: 3}, {x: 5, y: 3}, map));
// console.log(isSquare({x: 0, y: 2}, {x: 2, y: 2}, map));
// console.log(isSquare({x: 0, y: 2}, {x: 3, y: 2}, map));
// console.log(isSquare({x: 1, y: 3}, {x: 5, y: 3}, map));

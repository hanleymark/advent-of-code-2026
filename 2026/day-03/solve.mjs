//cSpell:ignore
import { readFileSync } from "node:fs";

/*
Part 2 plan!
------------
1. Create new dev branch
2. Create helper function to get two 'bottom' points of square given two top points
2. Refactor isSquare function to allow for rotated squares
3. Change tree search algorithm to include top left/right corners on different rows
*/

function part1(lines) {
  let totalSquares = 0;
  // We will use x and y to denote the position in the grid
  // Iterate through lines of the tree map
  for (let y = 0; y < lines.length - 1; y++) {
    const trees = getTrees(lines[y]);
    totalSquares += countSquares(trees, y, lines);
  }
  return totalSquares;
}

function part2(lines) {
  return "Pending";
}

// Function takes top left and right trees and checks if they have matching bottom left and right trees to make a square
function isSquare(topL, topR, lines) {
  const sideLength = topR.x - topL.x;
  const bottomL = Point(topL.x, topL.y + sideLength);
  const bottomR = Point(topR.x, bottomL.y);
  if (bottomL.y >= lines.length) {
    return false;
  }
  return (
    lines[bottomL.y][bottomL.x] === "#" && lines[bottomR.y][bottomR.x] === "#"
  );
}

// Function to recursively iterate through tree coordinates in a line and count those with matching bottom L and R trees
function countSquares(trees, y, lines, total = 0) {
  if (trees.length > 1) {
    const [tree1, ...rest] = trees;
    for (let i = 1; i < trees.length; i++) {
      const tree2 = trees[i];
      if (isSquare(Point(tree1, y), Point(tree2, y), lines)) {
        total += 1;
      }
    }
    return countSquares(rest, y, lines, total);
  }
  return total;
}

// Function returns array of indices of all trees in string
function getTrees(str) {
  const strArray = [...str];
  const trees = strArray.reduce((a, c, i) => {
    if (c === "#") {
      a.push(i);
    }
    return a;
  }, []);
  return trees;
}

// Function takes top two points of a square and returns an array of 4 points in the square
// Takes points in the form {x: 1, y: 1}
function getSquare(topL, topR) {}

// Struct for x,y pair to store tree locations
function Point(x, y) {
  return {
    x: x,
    y: y,
  };
}

// --------------------------------------------------------------------------------------------------------------------------
// Boilerplate Advent of Code set up. Reads input.txt (or file specified on command line) and calls part1 and part2 functions
// --------------------------------------------------------------------------------------------------------------------------
const input = process.argv[2] ?? new URL("./input.txt", import.meta.url);
let raw;
try {
  raw = readFileSync(input, "utf8");
} catch (error) {
  if (error.code !== "ENOENT") throw error;
  console.error(
    "Input file missing. Save input.txt next to solve.mjs or pass a file path.",
  );
  process.exit(1);
}
const lines = raw.replace(/\r\n/g, "\n").replace(/\n$/, "").split("\n");

console.log("%cPart 1 answer: ", "background-color: blue;", part1(lines));
console.log("Part 2 answer:", part2(lines));

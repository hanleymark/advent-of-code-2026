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
  let squares = 0;
  // We will use x and y to denote the position in the grid
  // Iterate through lines of the tree map
  for (let y = 0; y < lines.length - 1; y++) {
    const trees = getTrees(lines[y]);
    squares += countSquares(trees, y, lines);
  }
  return squares;
}

function part2(lines) {
  /*
  - Iterate left to right, start at top row
  - Get stars in row
  - Pick topL
  - Match with topR on same line
  - Move to next line down but start at topL.x + 1
  - Find a way to calculate search start x
  - Find a way to calculate search end y
  */

    let squares = 0;
    for (let y1 = 0; y1 < lines.length - 1; y1++) {
      const currentLine = lines[y1];
      for (let x1 = 0; x1 < currentLine.length; x1++) {
        const topL = lines[y1][x1];
        if (topL !== '#') {
          continue;
        }
        for (let x2 = x1 + 1; x2 < currentLine.length; x2++) {
          for (let y2 = y1; y2 < lines.length; y2++) {
            if (lines[y2][x2] === '#') {
              squares += isSquare(Point(x1, y1), Point(x2, y2), lines) ? 1 : 0;
            }
          }
        }

      }
    }
  return squares;
}

// Function takes two adjacent vertices of a square and calculates and checks if the 3rd and 4th vertices contain a tree
function isSquare(topL, topR, lines) {
  const dx = topR.x - topL.x;
  const dy = topR.y - topL.y;
  const botR = Point(topR.x - dy, topR.y + dx);
  const botL = Point(botR.x - dx, botR.y - dy);

  if (botR.y >= lines.length || botL.x < 0) {
    return false;
  }
  return  lines[botL.y][botL.x] === "#" && lines[botR.y][botR.x] === "#";
}

// Function to recursively iterate through tree coordinates in a line and count those with matching bottom L and R trees
function countSquares() {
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

//console.log("Part 1 answer: ", part1(lines));
console.log("Part 2 answer:", part2(lines));


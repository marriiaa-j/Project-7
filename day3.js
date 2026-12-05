
// ============================================================
// Advent of Code 2020 - Day 3: Toboggan Trajectory
// Challenge: https://adventofcode.com/2020/day/3
//
// Problem Understanding:
// The toboggan must travel through a map containing trees
// and open squares.
//
// A period (.) represents an open square.
// A hashtag (#) represents a tree.
//
// The map repeats infinitely to the right but contains
// a fixed number of vertical rows.
//
// Part 1:
// Count the trees encountered while moving right 3
// positions and down 1 position.
//
// Part 2:
// Count the trees encountered using five different slopes
// and multiply the five results together.
//
// Implementation Approach:
// 1. Read the personalized puzzle input from a text file.
// 2. Convert the input into an array of map rows.
// 3. Create a reusable function to traverse the map.
// 4. Use the remainder operator to handle horizontal repetition.
// 5. Count trees encountered along each slope.
// 6. Multiply the results to calculate the Part 2 answer.
// ============================================================


// Import the Node.js file system module to read input.txt.
// https://nodejs.org/api/fs.html
const fs = require("fs");

// Import the path module to locate the input file.
// https://nodejs.org/api/path.html
const path = require("path");


// ============================================================
// Reading and Processing the Puzzle Input
// ============================================================

// Construct the path to input.txt using the directory
// containing the current JavaScript file.
//
// This ensures the input file can be located regardless
// of the terminal's current working directory.
//
// path.join():
// https://nodejs.org/api/path.html#pathjoinpaths
//
// __dirname:
// https://nodejs.org/api/modules.html#__dirname
const inputPath = path.join(__dirname, "input.txt");

// Read the entire input file as a UTF-8 string.
//
// readFileSync():
// https://nodejs.org/api/fs.html#fsreadfilesyncpath-options
const input = fs.readFileSync(inputPath, "utf8");

// Remove unnecessary whitespace and separate the input
// into individual rows of the map.
//
// Each element in the array represents one row containing
// trees and open squares.
//
// The regular expression supports Windows and Unix
// line endings.
//
// trim():
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim
//
// split():
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
const map = input.trim().split(/\r?\n/);


// ============================================================
// Helper Function: Count Trees Along a Given Slope
// ============================================================

// I created a reusable function that accepts three parameters:
//
// map: The array containing the rows of the terrain.
// right: The number of horizontal positions to move.
// down: The number of vertical positions to move.
//
// This function allows both parts of the challenge to use
// the same traversal logic without duplicating code.
//
// JavaScript functions:
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions
function countTrees(map, right, down) {

    // Initialize the counter for trees encountered.
    let treeCount = 0;

    // The toboggan begins at the leftmost column.
    let x = 0;

    // Determine the width of the original map pattern.
    // Every row has the same number of characters.
    //
    // String length:
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/length
    const width = map[0].length;

    // Traverse the map vertically using a for loop.
    //
    // Start at the first destination row instead of row zero
    // because the starting square is not counted.
    //
    // Increasing y by down allows the function to support
    // slopes that skip rows, such as right 1 and down 2.
    //
    // The loop stops when the vertical position reaches
    // or exceeds the total number of map rows.
    //
    // for loop:
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for
    for (let y = down; y < map.length; y += down) {

        // Move horizontally according to the given slope.
        x += right;

        // The terrain repeats infinitely to the right.
        //
        // Instead of creating additional copies of the map,
        // use the remainder operator to wrap the horizontal
        // position into the original map width.
        //
        // For example, if the width is 31 and x is 33:
        //
        // 33 % 31 = 2
        //
        // This means horizontal position 33 corresponds
        // to column index 2 in the original map.
        //
        // Remainder operator:
        // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Remainder
        const column = x % width;

        // Access the character at the current location.
        //
        // map[y] selects the current row.
        // map[y][column] selects the character in that row.
        //
        // String character access:
        // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String
        const currentPosition = map[y][column];

        // Determine whether the current position is a tree.
        //
        // Strict equality:
        // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Strict_equality
        if (currentPosition === "#") {

            // Increase the counter whenever a tree
            // is encountered along the slope.
            treeCount++;
        }

        // If the current position is an open square (.),
        // the counter remains unchanged.
    }

    // Return the total number of trees encountered
    // after reaching the bottom of the map.
    //
    // return:
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/return
    return treeCount;
}


// ============================================================
// Part 1: Right 3, Down 1
// ============================================================

// Part 1 requires moving three positions right
// and one position down during each movement.
//
// Call the reusable traversal function with these values.
const answer1 = countTrees(map, 3, 1);

// Display the total number of trees encountered.
//
// console.log():
// https://nodejs.org/api/console.html#consolelogdata-args
console.log("Part 1 Answer:", answer1);


// ============================================================
// Part 2: Evaluate Five Different Slopes
// ============================================================

// Part 2 requires testing five different slopes.
//
// I store the slopes in a two-dimensional array.
// Each inner array contains two values:
//
// The first value represents horizontal movement.
// The second value represents vertical movement.
//
// Arrays:
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array
const slopes = [
    [1, 1], // Right 1, down 1
    [3, 1], // Right 3, down 1
    [5, 1], // Right 5, down 1
    [7, 1], // Right 7, down 1
    [1, 2]  // Right 1, down 2
];

// Initialize the product to 1 instead of 0.
//
// Multiplication must begin with 1 because multiplying
// any number by 0 would cause the final result to be 0.
let answer2 = 1;

// Iterate through every slope in the slopes array.
//
// Array destructuring extracts the horizontal and vertical
// movement values into separate variables.
//
// for...of:
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...of
//
// Destructuring:
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring
for (const [right, down] of slopes) {

    // Calculate the number of trees encountered
    // using the current slope.
    //
    // Each function call initializes its own coordinates
    // and counter, ensuring every traversal starts
    // independently from the top-left corner.
    const trees = countTrees(map, right, down);

    // Display the slope and its corresponding tree count.
    //
    // Template literals allow variables to be inserted
    // directly into a string using ${}.
    //
    // Template literals:
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals
    console.log(`Right ${right}, Down ${down}: ${trees} trees`);

    // Multiply the current product by the number of trees
    // encountered along this slope.
    //
    // The multiplication assignment operator is equivalent
    // to writing answer2 = answer2 * trees.
    //
    // Multiplication assignment:
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Multiplication_assignment
    answer2 *= trees;
}

// After evaluating all five slopes, display the final product.
// This product is the required answer for Part 2.
console.log("Part 2 Answer:", answer2);


// ============================================================
// Time and Space Complexity
// ============================================================
//
// Let n represent the number of rows in the map.
// Let m represent the width of each row.
//
// Part 1 Traversal Time Complexity: O(n)
//
// The program examines one position per row after
// the starting row.
//
// Part 2 Traversal Time Complexity: O(n)
//
// The program evaluates five different slopes.
// Since the number of slopes is constant, the overall
// traversal complexity remains linear.
//
// Input Processing Time Complexity: O(n * m)
//
// Reading and splitting the input requires processing
// all characters in the original map.
//
// Auxiliary Space Complexity: O(1)
//
// The traversal function only requires a fixed number
// of variables to track coordinates, width, and trees.
// The five slopes also occupy a fixed amount of space.
//
// Input Storage Complexity: O(n * m)
//
// The original terrain is stored as an array of strings.
//
// I chose this implementation because the remainder
// operator efficiently handles the repeating terrain,
// while the reusable function avoids duplicating code
// for each of the five slopes.
//
// This approach makes the solution easier to understand,
// maintain, debug, and extend to additional slopes.
// ============================================================

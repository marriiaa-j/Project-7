
// ============================================================
// Advent of Code 2020 - Day 1: Report Repair
// Challenge: https://adventofcode.com/2020/day/1
//
// Problem Understanding:
// The Elves need help correcting their expense report.
// The report contains a list of integers.
//
// Part 1: Find two distinct entries that add up to 2020
// and return the product of those two numbers.
//
// Part 2: Find three distinct entries that add up to 2020
// and return the product of those three numbers.
//
// Implementation Approach:
// I use nested loops to examine possible combinations
// of numbers until a combination adds up to 2020.
// ============================================================


// Import the Node.js file system module to read the puzzle input.
// Node.js documentation:
// https://nodejs.org/api/fs.html
const fs = require("fs");

// Import the path module to construct the input file location.
// This allows the program to locate input.txt regardless of
// which directory the terminal is currently running from.
// Node.js documentation:
// https://nodejs.org/api/path.html
const path = require("path");


// ============================================================
// Reading and Processing the Puzzle Input
// ============================================================

// path.join() combines the current file's directory with the
// input filename to create a valid file path.
// https://nodejs.org/api/path.html#pathjoinpaths
//
// __dirname represents the directory containing this script.
// https://nodejs.org/api/modules.html#__dirname
const inputPath = path.join(__dirname, "input.txt");

// readFileSync() reads the entire input file synchronously.
// The utf8 encoding returns the contents as a string.
// https://nodejs.org/api/fs.html#fsreadfilesyncpath-options
const input = fs.readFileSync(inputPath, "utf8");

// Convert the input string into an array of integers.
//
// trim() removes unnecessary whitespace at the beginning
// and end of the input.
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim
//
// split() separates the input into individual lines.
// The regular expression supports Windows and Unix line endings.
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
//
// map() applies the Number function to every array element,
// converting each string into a numerical value.
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map
//
// Number() converts a string into a number.
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number
const numbers = input.trim().split(/\r?\n/).map(Number);

// Define the target sum required by both parts of the puzzle.
const target = 2020;


// ============================================================
// Part 1: Find Two Numbers That Add Up to 2020
// ============================================================

// This function accepts an array of numbers and a target sum.
// It returns the product of two distinct entries whose sum
// equals the target.
//
// I chose a nested-loop approach because it systematically
// checks every possible pair without requiring additional
// data structures.
//
// MDN function documentation:
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions
function part1(numbers, target) {

    // The outer loop selects the first number.
    // The length property determines the size of the array.
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/length
    //
    // MDN for loop documentation:
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for
    for (let i = 0; i < numbers.length; i++) {

        // The inner loop selects the second number.
        // Starting at i + 1 prevents selecting the same
        // array entry twice and avoids checking duplicate pairs.
        for (let j = i + 1; j < numbers.length; j++) {

            // Add the two selected numbers and compare their
            // sum to the target using strict equality.
            // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Strict_equality
            if (numbers[i] + numbers[j] === target) {

                // Display the matching numbers to verify
                // that the correct pair was found.
                console.log("Part 1 matching numbers:",
                    numbers[i], numbers[j]);

                // Multiply the two matching numbers.
                // The product is the required puzzle answer.
                // Returning the result also stops the loops.
                // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/return
                return numbers[i] * numbers[j];
            }
        }
    }

    // If no matching pair exists, return null to indicate
    // that the program could not find a valid solution.
    return null;
}


// ============================================================
// Part 2: Find Three Numbers That Add Up to 2020
// ============================================================

// Part 2 extends the logic from Part 1 by requiring three
// distinct entries instead of two.
//
// I added a third nested loop to examine all possible
// combinations of three numbers.
//
// Each loop starts after the previous loop's index,
// ensuring that no array entry is reused within a combination.
function part2(numbers, target) {

    // Select the first number from the expense report.
    for (let i = 0; i < numbers.length; i++) {

        // Select the second number after the first number.
        for (let j = i + 1; j < numbers.length; j++) {

            // Select the third number after the second number.
            // Starting at j + 1 ensures all three indices
            // represent distinct entries in the expense report.
            for (let k = j + 1; k < numbers.length; k++) {

                // Calculate the sum of the three selected numbers.
                const sum = numbers[i] + numbers[j] + numbers[k];

                // Determine whether the sum satisfies the
                // puzzle requirement of exactly 2020.
                if (sum === target) {

                    // Display the three matching numbers
                    // so the result can be manually verified.
                    console.log("Part 2 matching numbers:",
                        numbers[i], numbers[j], numbers[k]);

                    // Multiply all three matching numbers.
                    // Return the product as the final answer.
                    return numbers[i] * numbers[j] * numbers[k];
                }
            }
        }
    }

    // Return null if no valid combination of three numbers
    // was found in the expense report.
    return null;
}


// ============================================================
// Execute Both Solutions and Display the Results
// ============================================================

// Call the Part 1 function using the personalized puzzle input
// and store the returned product in answer1.
const answer1 = part1(numbers, target);

// Display the final answer for Part 1.
// console.log() prints information to the terminal.
// https://nodejs.org/api/console.html#consolelogdata-args
console.log("Part 1 Answer:", answer1);

// Call the Part 2 function using the same puzzle input.
// The input does not change between Part 1 and Part 2.
const answer2 = part2(numbers, target);

// Display the final answer for Part 2.
console.log("Part 2 Answer:", answer2);


// ============================================================
// Time and Space Complexity
// ============================================================
//
// Part 1:
// Time Complexity: O(n^2)
// Two nested loops examine possible pairs of numbers.
//
// Part 2:
// Time Complexity: O(n^3)
// Three nested loops examine possible groups of three numbers.
//
// Auxiliary Space Complexity: O(1) for both functions.
// The functions only use a small number of additional variables.
// The input array itself requires O(n) space.
//
// Although more efficient algorithms exist, I chose nested
// loops because they are straightforward to implement,
// understand, debug, and verify for this puzzle's input size.
// ============================================================


// ============================================================
// Advent of Code 2020 - Day 9: Encoding Error
// Challenge: https://adventofcode.com/2020/day/9
//
// Problem Understanding:
// The XMAS encoding system begins with a preamble of
// 25 numbers.
//
// Every number after the preamble must be the sum of
// two different numerical values from the previous
// 25 numbers.
//
// Part 1:
// Find the first number that does not satisfy this rule.
//
// Implementation Approach:
// 1. Read the personalized puzzle input.
// 2. Convert the input into an array of numbers.
// 3. Define the preamble length as 25.
// 4. Use a sliding window to access previous numbers.
// 5. Use a Set to efficiently search for matching pairs.
// 6. Return the first number that has no valid pair.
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
// path.join():
// https://nodejs.org/api/path.html#pathjoinpaths
//
// __dirname:
// https://nodejs.org/api/modules.html#__dirname
const inputPath = path.join(__dirname, "input.txt");

// Read the entire puzzle input as a UTF-8 string.
//
// readFileSync():
// https://nodejs.org/api/fs.html#fsreadfilesyncpath-options
const input = fs.readFileSync(inputPath, "utf8");

// Remove unnecessary whitespace, separate the input
// into individual lines, and convert each line into
// a numerical value.
//
// trim() removes surrounding whitespace.
// split() separates the input into individual lines.
// map(Number) converts each string into a number.
//
// trim():
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim
//
// split():
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
//
// map():
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map
//
// Number():
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number
const numbers = input.trim().split(/\r?\n/).map(Number);

// Define the number of previous values that can be
// used to validate each subsequent number.
//
// The personalized puzzle input requires 25.
// The smaller example in the challenge requires 5.
const preambleLength = 25;


// ============================================================
// Helper Function: Determine Whether a Valid Pair Exists
// ============================================================

// This function receives an array of previous numbers
// and a target number.
//
// It returns true if two different numerical values
// in the array add up to the target.
//
// Instead of using nested loops to compare every pair,
// I use a Set to track previously examined numbers.
//
// This approach is similar to the Two Sum problem.
function hasValidPair(previousNumbers, target) {

    // Create an empty Set to store numbers that have
    // already been examined.
    //
    // A Set provides efficient membership checks
    // and automatically prevents duplicate values.
    //
    // Set:
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set
    const seen = new Set();

    // Iterate through each number in the current window.
    //
    // for...of:
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...of
    for (const number of previousNumbers) {

        // Calculate the complementary value required
        // to reach the target sum.
        //
        // For example:
        // target = 40
        // number = 25
        // complement = 15
        //
        // If 15 exists among the previously examined
        // numbers, then 25 + 15 equals 40.
        const complement = target - number;

        // Check whether the complementary number
        // already exists in the Set.
        //
        // Also ensure that the two numerical values
        // are different, as required by the problem.
        //
        // Set.has():
        // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/has
        //
        // Strict inequality:
        // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Strict_inequality
        //
        // Logical AND:
        // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_AND
        if (complement !== number && seen.has(complement)) {

            // A valid pair has been found.
            // Return true immediately because only
            // one valid pair is needed.
            return true;
        }

        // Add the current number to the Set so it can
        // be compared with subsequent numbers.
        //
        // Set.add():
        // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/add
        seen.add(number);
    }

    // If every number has been examined without
    // finding a matching pair, the target is invalid.
    return false;
}


// ============================================================
// Part 1: Find the First Invalid Number
// ============================================================

// This function examines every number after the preamble
// and determines whether it satisfies the XMAS rules.
//
// I use a sliding window because only the immediately
// preceding numbers are relevant to each validation.
function findInvalidNumber(numbers, preambleLength) {

    // Begin at the first number after the preamble.
    //
    // With a preamble of 25 numbers, indices 0 through 24
    // belong to the preamble.
    //
    // Index 25 is the first number that must be validated.
    //
    // for loop:
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for
    for (let i = preambleLength; i < numbers.length; i++) {

        // Store the current number that needs validation.
        const target = numbers[i];

        // Extract the immediately preceding numbers
        // using the slice() method.
        //
        // The starting index is inclusive.
        // The ending index is exclusive.
        //
        // For example, when i = 25:
        // numbers.slice(0, 25)
        //
        // When i = 26:
        // numbers.slice(1, 26)
        //
        // This creates a sliding window that moves
        // forward by one position during each iteration.
        //
        // Array.slice():
        // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/slice
        const previousNumbers = numbers.slice(
            i - preambleLength,
            i
        );

        // Call the helper function to determine whether
        // the target can be represented as the sum of
        // two different values in the current window.
        //
        // The logical NOT operator reverses the Boolean
        // result returned by hasValidPair().
        //
        // Logical NOT:
        // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_NOT
        if (!hasValidPair(previousNumbers, target)) {

            // The current number violates the XMAS rule.
            //
            // Return immediately because the problem
            // asks for the first invalid number.
            //
            // return:
            // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/return
            return target;
        }
    }

    // Return null if every number satisfies the rule.
    return null;
}


// ============================================================
// Execute the Solution and Display the Result
// ============================================================

// Call the validation function using the personalized
// puzzle input and the required preamble length.
const answer1 = findInvalidNumber(numbers, preambleLength);

// Display the first invalid number in the terminal.
//
// console.log():
// https://nodejs.org/api/console.html#consolelogdata-args
console.log("Part 1 Answer:", answer1);


// ============================================================
// Time and Space Complexity
// ============================================================
//
// Let n represent the total number of input numbers.
// Let p represent the preamble length.
//
// Time Complexity: O(n * p)
//
// Each number after the preamble must be validated
// against a window containing p previous numbers.
//
// Creating the window with slice() takes O(p) time.
//
// Searching for a matching pair using a Set takes
// O(p) time under typical constant-time Set operations.
//
// Because the puzzle fixes the preamble length at 25,
// the overall time complexity simplifies to O(n).
//
// Auxiliary Space Complexity: O(p)
//
// The temporary sliding window and Set can each
// contain up to p numbers.
//
// Since p is fixed at 25, the auxiliary space
// complexity simplifies to O(1).
//
// Input Storage Complexity: O(n)
//
// The original array stores all input numbers.
//
// I chose a Set instead of nested loops because it
// allows the program to search for complementary
// values without comparing every possible pair.
//
// The sliding window ensures that only the previous
// 25 numbers are considered during each validation.
//
// Separating the pair validation and invalid-number
// detection into reusable functions also makes the
// implementation easier to test, maintain, and extend.
// ============================================================

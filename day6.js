
// ============================================================
// Advent of Code 2020 - Day 6: Custom Customs
// Challenge: https://adventofcode.com/2020/day/6
//
// Problem Understanding:
// Each passenger answers a series of 26 yes-or-no questions,
// represented by the letters a through z.
//
// Each line represents one person's yes answers.
// Blank lines separate different groups of passengers.
//
// Part 1:
// Count the unique questions that anyone in each group
// answered yes to, then add together all group counts.
//
// Duplicate answers within the same group must only
// be counted once.
//
// Implementation Approach:
// 1. Read the personalized puzzle input.
// 2. Separate the input into individual groups.
// 3. Remove whitespace within each group.
// 4. Use a Set to eliminate duplicate answers.
// 5. Count the unique answers in each group.
// 6. Add all group counts to obtain the final answer.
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
// This allows the program to locate the input file
// regardless of the terminal's working directory.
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

// Remove unnecessary whitespace from the beginning
// and end of the input using trim().
//
// Split the input wherever a blank line occurs.
// Each element in the resulting array represents
// one group of passengers.
//
// The regular expression supports Windows and Unix
// line endings.
//
// trim():
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim
//
// split():
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
const groups = input.trim().split(/\r?\n\s*\r?\n/);


// ============================================================
// Helper Function: Count Unique Yes Answers
// ============================================================

// I created a reusable function that receives one group
// and returns the number of unique yes answers.
//
// I chose a Set because it automatically prevents
// duplicate values from being stored.
//
// This eliminates the need to manually compare every
// answer against previously encountered answers.
//
// JavaScript functions:
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions
function countUniqueAnswers(group) {

    // Remove all whitespace from the group's answers.
    //
    // The regular expression \s matches whitespace,
    // including spaces and newline characters.
    //
    // The global flag (g) ensures that every occurrence
    // of whitespace is removed.
    //
    // Example:
    // "abcx\nabcy\nabcz" becomes "abcxabcyabcz".
    //
    // String.replace():
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/replace
    //
    // Regular expressions:
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions
    const answers = group.replace(/\s/g, "");

    // Create a Set containing the characters in answers.
    //
    // A Set is a collection that only stores unique values.
    // When a character appears multiple times, it is
    // represented only once in the Set.
    //
    // Example:
    // "abcxabcyabcz" becomes:
    // Set { "a", "b", "c", "x", "y", "z" }
    //
    // This satisfies the problem's requirement that
    // duplicate yes answers must not be counted twice.
    //
    // Set documentation:
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set
    const uniqueAnswers = new Set(answers);

    // The size property returns the number of unique
    // elements stored in the Set.
    //
    // In the example above, the size is 6.
    //
    // Set.size:
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/size
    return uniqueAnswers.size;
}


// ============================================================
// Part 1: Calculate the Sum of Unique Yes Answers
// ============================================================

// This function examines every group and calculates
// the total number of unique yes answers across all groups.
function part1(groups) {

    // Initialize a variable to store the running total.
    let totalYesAnswers = 0;

    // Iterate through every group in the groups array.
    //
    // The for...of loop provides each group directly
    // without requiring a separate array index.
    //
    // for...of:
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...of
    for (const group of groups) {

        // Call the helper function to determine how many
        // unique questions received a yes answer.
        //
        // Each function call creates a new Set, ensuring
        // answers from different groups remain independent.
        const uniqueCount = countUniqueAnswers(group);

        // Add the current group's count to the running total.
        //
        // The addition assignment operator is equivalent to:
        // totalYesAnswers = totalYesAnswers + uniqueCount;
        //
        // Addition assignment:
        // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Addition_assignment
        totalYesAnswers += uniqueCount;
    }

    // Return the final sum after processing every group.
    //
    // return:
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/return
    return totalYesAnswers;
}


// ============================================================
// Execute the Solution and Display the Result
// ============================================================

// Call the Part 1 function using the personalized input.
const answer1 = part1(groups);

// Display the total number of unique yes answers
// across all groups in the terminal.
//
// console.log():
// https://nodejs.org/api/console.html#consolelogdata-args
console.log("Part 1 Answer:", answer1);


// ============================================================
// Time and Space Complexity
// ============================================================
//
// Let n represent the total number of characters
// in the puzzle input.
//
// Let m represent the maximum length of a group.
//
// Time Complexity: O(n)
//
// The program processes the input, removes whitespace,
// and inserts each answer into a Set.
//
// Each character is processed a constant number of times.
//
// Auxiliary Space Complexity: O(m)
//
// Removing whitespace creates a temporary string
// for the current group.
//
// The Set itself requires O(1) space because there are
// only 26 possible unique questions, from a through z.
//
// Input Storage Complexity: O(n)
//
// The original input and group array require space
// proportional to the size of the puzzle input.
//
// I chose a Set because it naturally handles duplicate
// values without requiring nested loops or manual
// duplicate detection.
//
// This makes the implementation efficient, readable,
// and easy to extend for Part 2.
// ============================================================

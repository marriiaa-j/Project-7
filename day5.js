
// ============================================================
// Advent of Code 2020 - Day 5: Binary Boarding
// Challenge: https://adventofcode.com/2020/day/5
//
// Problem Understanding:
// Each boarding pass contains ten characters that identify
// a passenger's row and column using binary space partitioning.
//
// The first seven characters determine one of 128 rows.
// The last three characters determine one of eight columns.
//
// Part 1:
// Decode every boarding pass, calculate its seat ID,
// and determine the highest seat ID.
//
// Implementation Approach:
// 1. Read the personalized puzzle input from a text file.
// 2. Separate the input into individual boarding passes.
// 3. Separate each boarding pass into row and column codes.
// 4. Convert the letters into binary digits.
// 5. Convert the binary values into decimal numbers.
// 6. Calculate each seat ID using row * 8 + column.
// 7. Determine the highest seat ID.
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

// Remove unnecessary whitespace and separate the input
// into individual boarding passes.
//
// Each element in the resulting array represents
// one passenger's boarding pass.
//
// trim():
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim
//
// split():
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
const boardingPasses = input.trim().split(/\r?\n/);


// ============================================================
// Helper Function: Decode a Boarding Pass
// ============================================================

// I created a reusable function that converts a boarding
// pass into its corresponding seat ID.
//
// Instead of repeatedly dividing the row and column ranges,
// I use binary conversion because each character represents
// a choice between the lower and upper halves of a range.
//
// Lower half = binary 0.
// Upper half = binary 1.
function decodeSeatID(boardingPass) {

    // Extract the first seven characters.
    // These characters represent the row number.
    //
    // Example: FBFBBFFRLR becomes FBFBBFF.
    //
    // slice() extracts part of a string without modifying
    // the original string. The ending index is excluded.
    //
    // String.slice():
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/slice
    const rowCode = boardingPass.slice(0, 7);

    // Extract the last three characters.
    // These characters represent the column number.
    //
    // Example: FBFBBFFRLR becomes RLR.
    const columnCode = boardingPass.slice(7);

    // Convert the row code into binary.
    //
    // F represents the lower half, so replace F with 0.
    // B represents the upper half, so replace B with 1.
    //
    // Example:
    // FBFBBFF becomes 0101100.
    //
    // replaceAll() replaces every occurrence of the
    // specified character with another character.
    //
    // String.replaceAll():
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/replaceAll
    const rowBinary = rowCode
        .replaceAll("F", "0")
        .replaceAll("B", "1");

    // Convert the column code into binary.
    //
    // L represents the lower half, so replace L with 0.
    // R represents the upper half, so replace R with 1.
    //
    // Example:
    // RLR becomes 101.
    const columnBinary = columnCode
        .replaceAll("L", "0")
        .replaceAll("R", "1");

    // Convert the binary row value into a decimal integer.
    //
    // parseInt() converts a string into an integer.
    // The second argument specifies the numerical base.
    //
    // Base 2 indicates that the string contains binary digits.
    //
    // Example: 0101100 in binary equals 44 in decimal.
    //
    // parseInt():
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/parseInt
    const row = parseInt(rowBinary, 2);

    // Convert the binary column value into decimal.
    //
    // Example: 101 in binary equals 5 in decimal.
    const column = parseInt(columnBinary, 2);

    // Calculate the unique seat ID using the formula
    // provided in the challenge.
    //
    // Seat ID = row * 8 + column.
    //
    // Multiplying the row by 8 accounts for the eight
    // seats available in every row.
    //
    // Example: 44 * 8 + 5 = 357.
    const seatID = row * 8 + column;

    // Return the calculated seat ID.
    //
    // return:
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/return
    return seatID;
}


// ============================================================
// Convert All Boarding Passes into Seat IDs
// ============================================================

// The map() method applies the decodeSeatID function
// to every boarding pass in the array.
//
// It creates a new array containing the calculated seat IDs
// without modifying the original boarding passes.
//
// Storing the seat IDs separately also allows them
// to be reused for Part 2.
//
// Array.map():
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map
const seatIDs = boardingPasses.map(decodeSeatID);


// ============================================================
// Part 1: Find the Highest Seat ID
// ============================================================

// Math.max() returns the largest number among its arguments.
//
// The spread operator (...) expands the seatIDs array
// into individual arguments that Math.max() can compare.
//
// Example:
// Math.max(...[357, 567, 119, 820]) returns 820.
//
// Math.max():
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/max
//
// Spread syntax:
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax
const answer1 = Math.max(...seatIDs);

// Display the highest seat ID in the terminal.
//
// console.log():
// https://nodejs.org/api/console.html#consolelogdata-args
console.log("Part 1 Answer:", answer1);


// ============================================================
// Time and Space Complexity
// ============================================================
//
// Let n represent the number of boarding passes.
//
// Time Complexity: O(n)
//
// Every boarding pass contains exactly ten characters,
// so decoding an individual boarding pass takes constant
// time, O(1).
//
// The map() method processes all n boarding passes.
// Math.max() also examines all n seat IDs.
//
// Therefore, the overall time complexity is O(n).
//
// Auxiliary Space Complexity: O(n)
//
// The seatIDs array stores one numerical seat ID for
// every boarding pass.
//
// I chose binary conversion instead of manually dividing
// numerical ranges because it produces the same result
// with fewer operations in the source code.
//
// Separating the decoding logic into a reusable function
// also makes the solution easier to understand, test,
// maintain, and extend for Part 2.
// ============================================================

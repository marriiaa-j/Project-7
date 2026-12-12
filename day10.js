
// ============================================================
// Advent of Code 2020 - Day 10: Adapter Array
// Challenge: https://adventofcode.com/2020/day/10
//
// Problem Understanding:
// Each adapter has a specific joltage rating.
//
// An adapter can connect to a source that is 1, 2,
// or 3 jolts lower than its own rating.
//
// The charging outlet starts at 0 jolts.
// The device's built-in adapter is rated 3 jolts higher
// than the highest available adapter.
//
// Part 1:
// Use every adapter and calculate the number of 1-jolt
// differences multiplied by the number of 3-jolt differences.
//
// Implementation Approach:
// 1. Read the personalized puzzle input.
// 2. Convert the input into an array of numbers.
// 3. Sort the adapters in ascending numerical order.
// 4. Add the charging outlet and built-in device adapter.
// 5. Calculate the difference between consecutive adapters.
// 6. Count the differences of 1, 2, and 3 jolts.
// 7. Multiply the 1-jolt and 3-jolt counts.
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

// Remove surrounding whitespace, separate the input
// into individual lines, and convert each line into
// a numerical joltage rating.
//
// trim() removes unnecessary whitespace.
// split() separates the individual adapter ratings.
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
const adapters = input.trim().split(/\r?\n/).map(Number);


// ============================================================
// Helper Function: Prepare the Adapter Chain
// ============================================================

// I created a reusable function that prepares the adapter
// chain by sorting the ratings and adding both endpoints.
//
// This function can also be reused in Part 2.
function prepareAdapters(adapters) {

    // Create a copy of the original adapter array.
    //
    // The spread syntax copies the elements into a new array.
    // This prevents sort() from modifying the original input.
    //
    // Spread syntax:
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax
    const sortedAdapters = [...adapters];

    // Sort the adapters in ascending numerical order.
    //
    // JavaScript's default sort() compares values as strings.
    // Therefore, a comparison function is necessary to
    // ensure that the numbers are sorted numerically.
    //
    // If a - b is negative, a comes before b.
    // If a - b is positive, b comes before a.
    // If a - b is zero, their values are equal.
    //
    // Array.sort():
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort
    sortedAdapters.sort((a, b) => a - b);

    // Retrieve the highest adapter rating.
    //
    // Because the array is sorted in ascending order,
    // the final element contains the highest value.
    //
    // Array.length:
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/length
    const highestAdapter =
        sortedAdapters[sortedAdapters.length - 1];

    // Calculate the device's built-in adapter rating.
    //
    // The problem states that this value is always
    // exactly 3 jolts higher than the highest adapter.
    const deviceAdapter = highestAdapter + 3;

    // Add the charging outlet to the beginning of the array.
    //
    // The charging outlet always has a rating of zero.
    //
    // Array.unshift():
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/unshift
    sortedAdapters.unshift(0);

    // Add the device's built-in adapter to the end
    // of the sorted adapter chain.
    //
    // Array.push():
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/push
    sortedAdapters.push(deviceAdapter);

    // Return the completed adapter chain.
    //
    // Example:
    // [0, 1, 4, 5, 6, 7, 10, 11, 12, 15, 16, 19, 22]
    return sortedAdapters;
}


// ============================================================
// Part 1: Count Joltage Differences
// ============================================================

// This function examines consecutive adapters and counts
// the number of differences of 1, 2, and 3 jolts.
function part1(adapters) {

    // Prepare the complete adapter chain.
    const chain = prepareAdapters(adapters);

    // Initialize separate counters for each possible
    // joltage difference.
    let oneJolt = 0;
    let twoJolt = 0;
    let threeJolt = 0;

    // Start at index 1 because each adapter must be
    // compared with the adapter immediately before it.
    //
    // Starting at index 0 would attempt to access
    // a nonexistent previous adapter.
    //
    // for loop:
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for
    for (let i = 1; i < chain.length; i++) {

        // Calculate the difference between the current
        // adapter and the previous adapter.
        //
        // Example:
        // Previous adapter = 1
        // Current adapter = 4
        // Difference = 4 - 1 = 3
        const difference = chain[i] - chain[i - 1];

        // Determine which joltage difference occurred
        // and increase the corresponding counter.
        //
        // Strict equality:
        // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Strict_equality
        if (difference === 1) {

            // Record a difference of one jolt.
            oneJolt++;

        } else if (difference === 2) {

            // Record a difference of two jolts.
            twoJolt++;

        } else if (difference === 3) {

            // Record a difference of three jolts.
            threeJolt++;

        } else {

            // Any other difference violates the adapter
            // connection requirements.
            //
            // Throw an error to indicate that the chain
            // cannot connect every adapter successfully.
            //
            // Error:
            // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error
            throw new Error(
                `Invalid joltage difference: ${difference}`
            );
        }
    }

    // Display the distribution of joltage differences.
    //
    // These additional results make it easier to verify
    // that the program is counting differences correctly.
    //
    // console.log():
    // https://nodejs.org/api/console.html#consolelogdata-args
    console.log("1-jolt differences:", oneJolt);
    console.log("2-jolt differences:", twoJolt);
    console.log("3-jolt differences:", threeJolt);

    // Multiply the number of 1-jolt differences by
    // the number of 3-jolt differences.
    //
    // This is the final answer required by Part 1.
    //
    // Multiplication operator:
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Multiplication
    return oneJolt * threeJolt;
}


// ============================================================
// Execute the Solution and Display the Result
// ============================================================

// Call the Part 1 function using the personalized input.
const answer1 = part1(adapters);

// Display the final answer in the terminal.
console.log("Part 1 Answer:", answer1);


// ============================================================
// Time and Space Complexity
// ============================================================
//
// Let n represent the number of available adapters.
//
// Sorting Time Complexity: O(n log n) in typical
// modern Node.js implementations.
//
// Sorting is the most computationally expensive
// operation in this solution.
//
// Traversal Time Complexity: O(n)
//
// The program examines each consecutive pair of adapters
// exactly once to calculate their joltage difference.
//
// Overall Time Complexity: O(n log n)
//
// Sorting dominates the overall execution time.
//
// Auxiliary Space Complexity: O(n)
//
// A copy of the original adapter array is created.
// The difference counters require constant space.
//
// Input Storage Complexity: O(n)
//
// The original array stores all adapter ratings.
//
// I chose sorting because every adapter must be used,
// and each valid connection requires an increasing
// joltage rating.
//
// Sorting places the adapters in the required order,
// eliminating the need to search for possible connections
// individually.
//
// Separating the chain preparation and validation logic
// also makes the implementation easier to understand,
// maintain, and extend for Part 2.
// ============================================================

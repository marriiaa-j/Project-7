
// ============================================================
// Advent of Code 2020 - Day 4: Passport Processing
// Challenge: https://adventofcode.com/2020/day/4
//
// Problem Understanding:
// The airport's passport scanners are having difficulty
// determining which passports contain all required fields.
//
// Each passport contains key:value pairs separated by
// spaces or newlines. Blank lines separate passports.
//
// Part 1:
// Count passports that contain all seven required fields.
// The country ID (cid) field is optional.
//
// Implementation Approach:
// 1. Read the puzzle input from a text file.
// 2. Separate the input into individual passports.
// 3. Convert each passport into a JavaScript object.
// 4. Check whether every required field exists.
// 5. Count and display the number of valid passports.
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

// Remove unnecessary whitespace from the beginning
// and end of the input.
//
// Split the input wherever a blank line occurs.
// The regular expression supports both Windows and
// Unix line endings.
//
// Each element now represents an individual passport.
//
// trim():
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim
//
// split():
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
const passports = input.trim().split(/\r?\n\s*\r?\n/);


// ============================================================
// Define the Required Passport Fields
// ============================================================

// Store the seven required fields in an array.
//
// The country ID (cid) is intentionally excluded because
// the problem states that this field is optional.
//
// JavaScript arrays:
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array
const requiredFields = [
    "byr", // Birth Year
    "iyr", // Issue Year
    "eyr", // Expiration Year
    "hgt", // Height
    "hcl", // Hair Color
    "ecl", // Eye Color
    "pid"  // Passport ID
];


// ============================================================
// Helper Function: Convert a Passport into an Object
// ============================================================

// I created a reusable function that converts each passport
// from a string into a JavaScript object.
//
// Objects allow passport fields to be accessed by their
// names instead of relying on their order in the input.
//
// JavaScript objects:
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects
function parsePassport(passport) {

    // Create an empty object to store the passport fields.
    const passportData = {};

    // Split the passport into individual key:value pairs.
    //
    // The regular expression \s+ matches one or more
    // whitespace characters, including spaces and newlines.
    //
    // Regular expressions:
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions
    const fields = passport.split(/\s+/);

    // Iterate through every field in the passport.
    //
    // for...of:
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...of
    for (const field of fields) {

        // Separate the field name from its value.
        //
        // Example:
        // "byr:1937"
        //
        // key = "byr"
        // value = "1937"
        //
        // Array destructuring assigns the two returned
        // elements to separate variables.
        //
        // Destructuring:
        // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring
        const [key, value] = field.split(":");

        // Store the value in the object using its field name.
        //
        // Bracket notation allows a variable to be used
        // as the property name.
        //
        // Property accessors:
        // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Property_accessors
        passportData[key] = value;
    }

    // Return the completed passport object.
    return passportData;
}


// ============================================================
// Helper Function: Check Required Fields
// ============================================================

// This function determines whether a passport contains
// every required field.
//
// It does not validate the actual field values because
// Part 1 only requires checking whether fields exist.
function hasRequiredFields(passport) {

    // The every() method checks whether all elements
    // in the requiredFields array satisfy a condition.
    //
    // Object.hasOwn() checks whether the passport object
    // contains the specified field as its own property.
    //
    // If even one required field is missing,
    // every() returns false.
    //
    // Array.every():
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/every
    //
    // Object.hasOwn():
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/hasOwn
    return requiredFields.every(
        field => Object.hasOwn(passport, field)
    );
}


// ============================================================
// Part 1: Count Valid Passports
// ============================================================

// This function examines every passport and returns
// the total number containing all required fields.
function part1(passports) {

    // Initialize the valid passport counter.
    let validPassports = 0;

    // Iterate through each passport in the input.
    for (const passport of passports) {

        // Convert the passport string into an object
        // using the reusable parsing function.
        const passportData = parsePassport(passport);

        // Check whether all seven required fields exist.
        if (hasRequiredFields(passportData)) {

            // Increase the counter only when the
            // passport satisfies the requirements.
            validPassports++;
        }
    }

    // Return the total number of valid passports
    // after examining the entire batch.
    return validPassports;
}


// ============================================================
// Execute the Solution and Display the Result
// ============================================================

// Call the Part 1 function using the personalized input.
const answer1 = part1(passports);

// Display the number of valid passports in the terminal.
//
// console.log():
// https://nodejs.org/api/console.html#consolelogdata-args
console.log("Part 1 Answer:", answer1);


// ============================================================
// Time and Space Complexity
// ============================================================
//
// Let n represent the number of passports.
// Let m represent the maximum length of a passport entry.
//
// Time Complexity: O(n * m)
//
// Each passport must be parsed into individual fields.
// Checking the seven required fields takes constant time
// because the number of required fields does not change.
//
// Auxiliary Space Complexity: O(m)
//
// Each passport is temporarily converted into an object
// containing its field names and values.
//
// Input Storage Complexity: O(n * m)
//
// The original passport entries are stored in an array.
//
// I chose JavaScript objects because passport information
// is naturally represented as key:value pairs.
//
// I also separated the parsing and validation logic into
// reusable functions to reduce code duplication and make
// the program easier to extend for Part 2.
// ============================================================

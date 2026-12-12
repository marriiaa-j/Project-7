
// ============================================================
// Advent of Code 2020 - Day 8: Handheld Halting
// Challenge: https://adventofcode.com/2020/day/8
//
// Problem Understanding:
// The handheld console contains boot code that enters
// an infinite loop because instructions are repeated.
//
// Each instruction contains an operation and an argument.
//
// acc: Changes the accumulator.
// jmp: Jumps to another instruction.
// nop: Performs no operation.
//
// Part 1:
// Determine the accumulator's value immediately before
// an instruction is executed for the second time.
//
// Implementation Approach:
// 1. Read the personalized puzzle input.
// 2. Separate the input into individual instructions.
// 3. Convert each instruction into a JavaScript object.
// 4. Track the current instruction using an instruction pointer.
// 5. Use a Set to record previously executed instructions.
// 6. Execute instructions according to their operations.
// 7. Stop when a repeated instruction is detected.
// 8. Return the accumulator's value.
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
// into individual lines.
//
// Each line represents one boot code instruction.
//
// trim():
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim
//
// split():
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
const lines = input.trim().split(/\r?\n/);


// ============================================================
// Convert the Input into Instruction Objects
// ============================================================

// I use map() to convert each instruction string into
// an object containing an operation and an argument.
//
// This makes the instructions easier to access and modify.
//
// Array.map():
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map
const instructions = lines.map(line => {

    // Separate the operation from its argument.
    //
    // Example:
    // "acc +7"
    //
    // operation = "acc"
    // argument = "+7"
    //
    // Destructuring:
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring
    const [operation, argument] = line.split(" ");

    // Convert the argument from a string into a number.
    //
    // Number("+7") returns 7.
    // Number("-3") returns -3.
    //
    // Number():
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number
    //
    // Return an object representing the instruction.
    return {
        operation: operation,
        argument: Number(argument)
    };
});


// ============================================================
// Helper Function: Execute the Boot Code
// ============================================================

// I created a reusable function that simulates the boot code.
//
// The function tracks the accumulator, the current
// instruction, and all previously executed instructions.
//
// It returns both the accumulator and whether the program
// terminated successfully. This structure will also make
// the function useful for Part 2.
function runProgram(instructions) {

    // The accumulator stores the numerical value modified
    // by acc instructions. It initially starts at zero.
    let accumulator = 0;

    // The instruction pointer stores the array index
    // of the next instruction to execute.
    //
    // Index zero represents the first instruction.
    let pointer = 0;

    // Create a Set to record previously executed instructions.
    //
    // I store instruction indices instead of instruction
    // strings because two different lines could contain
    // identical operations and arguments.
    //
    // Set documentation:
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set
    const visited = new Set();

    // Continue executing instructions while the pointer
    // refers to a valid position within the program.
    //
    // while loop:
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/while
    while (pointer >= 0 && pointer < instructions.length) {

        // Check whether the current instruction has
        // already been executed.
        //
        // Set.has() returns true if the specified value
        // already exists in the Set.
        //
        // Set.has():
        // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/has
        if (visited.has(pointer)) {

            // A repeated instruction indicates an
            // infinite loop because the program's jumps
            // do not depend on the accumulator.
            //
            // Return immediately before executing the
            // repeated instruction a second time.
            return {
                accumulator: accumulator,
                terminated: false
            };
        }

        // Record the current instruction as visited.
        //
        // Set.add():
        // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/add
        visited.add(pointer);

        // Retrieve the operation and argument from
        // the current instruction object.
        const { operation, argument } = instructions[pointer];

        // Use a switch statement to determine which
        // operation should be executed.
        //
        // A switch statement is useful because the program
        // supports three distinct operation types.
        //
        // switch:
        // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/switch
        switch (operation) {

            case "acc":

                // Add the argument to the accumulator.
                // A negative argument decreases its value.
                accumulator += argument;

                // Move to the next instruction.
                pointer++;

                // Exit the current switch case.
                break;

            case "jmp":

                // Move the instruction pointer by the
                // argument instead of moving one position.
                //
                // Positive arguments move forward.
                // Negative arguments move backward.
                //
                // Example:
                // pointer = 4, argument = -3
                // The next instruction is at index 1.
                pointer += argument;

                break;

            case "nop":

                // No operation is performed.
                // The accumulator remains unchanged.
                //
                // Continue to the next instruction.
                pointer++;

                break;

            default:

                // If an unexpected operation is encountered,
                // stop execution and report an error.
                //
                // Error:
                // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error
                throw new Error(`Unknown operation: ${operation}`);
        }
    }

    // The program terminates successfully only when
    // the pointer reaches exactly one position after
    // the final instruction.
    //
    // Other out-of-bounds positions are not considered
    // successful termination.
    return {
        accumulator: accumulator,
        terminated: pointer === instructions.length
    };
}


// ============================================================
// Part 1: Find the Accumulator Before an Infinite Loop
// ============================================================

// Execute the original boot code using the helper function.
const result = runProgram(instructions);

// Retrieve the accumulator value from the returned object.
const answer1 = result.accumulator;

// Display the Part 1 answer in the terminal.
//
// console.log():
// https://nodejs.org/api/console.html#consolelogdata-args
console.log("Part 1 Answer:", answer1);


// ============================================================
// Time and Space Complexity
// ============================================================
//
// Let n represent the number of instructions.
//
// Time Complexity: O(n)
//
// Every instruction is executed at most once before
// the program detects a repeated instruction or exits.
//
// Set.has() and Set.add() typically provide efficient,
// constant-time operations in common implementations.
//
// Auxiliary Space Complexity: O(n)
//
// The visited Set may store up to n instruction indices.
//
// The accumulator and instruction pointer require
// constant additional space.
//
// Input Storage Complexity: O(n)
//
// The instruction array stores one object per instruction.
//
// I chose a Set instead of an array for tracking visited
// instructions because membership checks are generally
// more efficient than repeatedly searching an array.
//
// I also separated the execution logic into a reusable
// function so the boot code can be tested and modified
// without rewriting the simulation.
// ============================================================

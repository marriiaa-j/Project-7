
// ============================================================
// Advent of Code 2020 - Day 7: Handy Haversacks
// Challenge: https://adventofcode.com/2020/day/7
//
// Problem Understanding:
// Each luggage rule describes a bag color and the bags
// that it is required to contain.
//
// Bags can contain other bags, creating multiple levels
// of containment relationships.
//
// Part 1:
// Determine how many different bag colors can eventually
// contain at least one shiny gold bag, either directly
// or indirectly.
//
// Implementation Approach:
// 1. Read the personalized puzzle input.
// 2. Separate the input into individual luggage rules.
// 3. Extract the bag colors and containment relationships.
// 4. Store reverse containment relationships in a Map.
// 5. Recursively search for possible outer bags.
// 6. Use a Set to prevent duplicate colors from being counted.
// 7. Return the total number of possible outer bag colors.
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
// into individual luggage rules.
//
// Each element represents one bag containment rule.
//
// trim():
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim
//
// split():
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
const rules = input.trim().split(/\r?\n/);


// ============================================================
// Helper Function: Build Reverse Bag Relationships
// ============================================================

// I created a function that converts the luggage rules
// into a reverse containment graph.
//
// Normally, a rule tells us which bags are inside
// another bag.
//
// However, Part 1 asks which bags can contain a particular
// bag. Therefore, reversing the relationships makes
// searching for possible outer bags more efficient.
function buildReverseGraph(rules) {

    // Create a Map to store the containment relationships.
    //
    // Each key represents an inner bag color.
    // Each value is a Set of possible outer bag colors.
    //
    // Map documentation:
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map
    const graph = new Map();

    // Iterate through every luggage rule.
    //
    // for...of:
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...of
    for (const rule of rules) {

        // Separate the outer bag color from its contents.
        //
        // Example:
        // "light red bags contain 1 bright white bag,
        // 2 muted yellow bags."
        //
        // outerBag = "light red"
        // contents = "1 bright white bag, 2 muted yellow bags."
        const [outerBag, contents] = rule.split(" bags contain ");

        // If the bag contains no other bags, there are
        // no containment relationships to record.
        //
        // String.includes():
        // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/includes
        if (contents.includes("no other bags")) {
            continue;
        }

        // Use a regular expression to extract the quantity
        // and color of every contained bag.
        //
        // (\d+) captures one or more numerical digits.
        // ([a-z]+ [a-z]+) captures a two-word bag color.
        // bags? matches either "bag" or "bags".
        // The global flag finds every matching bag.
        //
        // String.matchAll():
        // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/matchAll
        //
        // Regular expressions:
        // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions
        const matches = contents.matchAll(
            /(\d+) ([a-z]+ [a-z]+) bags?/g
        );

        // Examine each contained bag found in the rule.
        for (const match of matches) {

            // The second capture group contains the color.
            //
            // The quantity is not needed for Part 1
            // because we only care whether containment
            // is possible, not how many bags are contained.
            const innerBag = match[2];

            // Check whether the inner bag already exists
            // as a key in the Map.
            //
            // Map.has():
            // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/has
            if (!graph.has(innerBag)) {

                // Create an empty Set for this bag color.
                //
                // A Set prevents duplicate outer bag
                // relationships from being stored.
                //
                // Map.set():
                // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/set
                //
                // Set:
                // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set
                graph.set(innerBag, new Set());
            }

            // Retrieve the Set associated with the inner bag
            // and add the outer bag color to it.
            //
            // Example:
            // "shiny gold" -> "bright white"
            //
            // This means a bright white bag can directly
            // contain a shiny gold bag.
            //
            // Map.get():
            // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/get
            //
            // Set.add():
            // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/add
            graph.get(innerBag).add(outerBag);
        }
    }

    // Return the completed reverse containment graph.
    return graph;
}


// ============================================================
// Helper Function: Recursively Search for Outer Bags
// ============================================================

// This function searches for every bag color that can
// eventually contain the specified target bag.
//
// Recursion occurs when a function calls itself to solve
// a smaller instance of the same problem.
//
// I chose recursion because bag containment can occur
// through an unknown number of levels.
//
// Recursion documentation:
// https://developer.mozilla.org/en-US/docs/Glossary/Recursion
function findOuterBags(graph, color, visited) {

    // Retrieve all bags that directly contain
    // the current bag color.
    //
    // If no outer bags exist, use an empty Set.
    //
    // The logical OR operator provides a fallback value.
    //
    // Logical OR:
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_OR
    const outerBags = graph.get(color) || new Set();

    // Examine every possible outer bag.
    for (const outerBag of outerBags) {

        // Check whether this bag color has already
        // been discovered during the search.
        //
        // This prevents duplicate counting and avoids
        // repeatedly exploring the same relationships.
        //
        // Set.has():
        // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/has
        if (!visited.has(outerBag)) {

            // Record the newly discovered outer bag.
            visited.add(outerBag);

            // Recursively search for bags that can
            // contain this newly discovered bag.
            //
            // For example:
            // shiny gold -> bright white -> light red
            //
            // This allows the program to discover
            // indirect containment relationships.
            findOuterBags(graph, outerBag, visited);
        }
    }

    // Recursion naturally stops when there are no
    // additional unvisited outer bags to explore.
}


// ============================================================
// Part 1: Count Possible Outer Bag Colors
// ============================================================

function part1(rules) {

    // Convert the luggage rules into a reverse graph.
    const graph = buildReverseGraph(rules);

    // Create a Set to store discovered bag colors.
    //
    // Include shiny gold initially so it cannot be
    // counted as an outer bag if a cycle exists.
    const visited = new Set(["shiny gold"]);

    // Begin the recursive search from the target bag.
    findOuterBags(graph, "shiny gold", visited);

    // The size property returns the number of unique
    // colors stored in the Set.
    //
    // Subtract one to exclude the original shiny gold bag.
    //
    // Set.size:
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/size
    return visited.size - 1;
}


// ============================================================
// Execute the Solution and Display the Result
// ============================================================

// Call the Part 1 function using the personalized input.
const answer1 = part1(rules);

// Display the number of bag colors that can eventually
// contain at least one shiny gold bag.
//
// console.log():
// https://nodejs.org/api/console.html#consolelogdata-args
console.log("Part 1 Answer:", answer1);


// ============================================================
// Time and Space Complexity
// ============================================================
//
// Let V represent the number of unique bag colors.
// Let E represent the number of containment relationships.
// Let N represent the total length of the puzzle input.
//
// Input Parsing Time Complexity: O(N)
//
// Every luggage rule must be processed to extract
// the bag colors and containment relationships.
//
// Graph Traversal Time Complexity: O(V + E)
//
// Each discovered bag color is explored at most once.
// Each relevant containment relationship is examined.
//
// Auxiliary Space Complexity: O(V + E)
//
// The Map stores bag containment relationships.
// The visited Set stores discovered bag colors.
// The recursive call stack can contain up to V calls.
//
// Input Storage Complexity: O(N)
//
// I chose a reverse graph and recursive depth-first search
// because the problem involves nested relationships.
//
// Reversing the relationships allows the program to search
// directly from the shiny gold bag toward possible outer
// bags instead of independently searching every bag.
//
// Using a Set prevents duplicate counting and unnecessary
// repeated searches.
// ============================================================

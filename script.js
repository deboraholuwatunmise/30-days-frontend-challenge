// Print a welcome message to the browser console
console.log("Hello, JavaScript!");

// Store variables about myself using const (unchanging) and let (changing)
// Includes a string (text), a number, and a boolean (true/false)
const fullName = "Deborah Kolawole"; // string
let age = 24;                        // number (change this to your real age!)
const isDeveloper = true;            // boolean

// Check and print the data type of each variable using typeof
console.log(typeof fullName);    // string
console.log(typeof age);         // number
console.log(typeof isDeveloper); // boolean

// Join text and variables together using a template literal (backticks ` ` and ${})
const introMessage = `My name is ${fullName}, I am ${age} years old, and it is ${isDeveloper} that I am learning JavaScript.`;
console.log(introMessage);

// Practice math operators (+, -, *, /, and %)
const currentYear = 2026;
const birthYear = currentYear - age;          // Subtraction (-)
const ageNextYear = age + 1;                  // Addition (+)
const doubleAge = age * 2;                    // Multiplication (*)
const halfAge = age / 2;                      // Division (/)
const remainder = age % 5;                    // Remainder / Modulus (%)

console.log(`I was born around ${birthYear}.`);
console.log(`Next year I will be ${ageNextYear}.`);
console.log(`Double my age is ${doubleAge}, and half my age is ${halfAge}.`);
console.log(`The remainder when my age is divided by 5 is ${remainder}.`);
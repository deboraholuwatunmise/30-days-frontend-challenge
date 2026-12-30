// Arithmetic shortcuts (+= and ++)
let points = 10;
points += 5; // Same as points = points + 5 (now 15)
points++;    // Adds 1 (now 16)
console.log("Updated points:", points);

// Comparison operators (>, <, >=, <=, ===, !==)
console.log("10 > 5:", 10 > 5);       // true
console.log("10 < 5:", 10 < 5);       // false
console.log("18 >= 18:", 18 >= 18);   // true
console.log("15 <= 10:", 15 <= 10);   // false
console.log("5 === 5:", 5 === 5);     // true (strict equality)
console.log("5 !== 3:", 5 !== 3);     // true (not equal)

// Voting Checker (using prompt, Number, and if/else)
const ageInput = prompt("Enter your age:");
const age = Number(ageInput);

if (!ageInput || ageInput.trim() === "" || Number.isNaN(age)) {
  console.log("Please enter a valid number for your age.");
} else if (age >= 18) {
  console.log(`Age ${age}: You can vote!`);
} else {
  console.log(`Age ${age}: You are too young to vote.`);
}

// Grade Program (A, B, C, D, or F)
const scoreInput = prompt("Enter your exam score (0 - 100):");
const score = Number(scoreInput);

if (!scoreInput || scoreInput.trim() === "" || Number.isNaN(score)) {
  console.log("Please enter a valid exam score.");
} else if (score >= 70) {
  console.log(`Score ${score}: Grade A`);
} else if (score >= 60) {
  console.log(`Score ${score}: Grade B`);
} else if (score >= 50) {
  console.log(`Score ${score}: Grade C`);
} else if (score >= 45) {
  console.log(`Score ${score}: Grade D`);
} else {
  console.log(`Score ${score}: Grade F`);
}

// Logical operators (&&, ||, !)
// 1. && (AND) - Login check
const username = "deborah";
const password = "123";
if (username === "deborah" && password === "123") {
  console.log("Login successful!");
} else {
  console.log("Wrong username or password.");
}

// || (OR) - Weekend check
const today = "Saturday";
if (today === "Saturday" || today === "Sunday") {
  console.log("It is the weekend!");
} else {
  console.log("It is a weekday.");
}

// ! (NOT) - Flip true/false
const isRaining = false;
console.log("Should I go out without an umbrella?", !isRaining); // flips false to true
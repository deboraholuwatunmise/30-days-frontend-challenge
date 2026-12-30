// Step 19: Create an array of 5 hobbies, print the first item [0] and total length
const hobbies = ["coding", "hairstyling", "reading", "music", "cooking"];
console.log("First hobby:", hobbies[0]);
console.log("Number of hobbies:", hobbies.length);

// Step 20: Change the array using push(), pop(), and index replacement
hobbies.push("traveling");       // Adds "traveling" to the end
hobbies.pop();                   // Removes the last item ("traveling")
hobbies[1] = "wig making";       // Replaces the 2nd item (index 1)
console.log("Updated hobbies:", hobbies);

// Step 21: Write a for loop that prints numbers 1 to 10
console.log("--- Numbers 1 to 10 ---");
for (let i = 1; i <= 10; i++) {
  console.log(i);
}

// Step 22: Print the times table of a number you choose (e.g. 7 x 1 = 7 to 7 x 12 = 84)
const tableNumber = 7;
console.log(`--- ${tableNumber} Times Table ---`);
for (let i = 1; i <= 12; i++) {
  console.log(`${tableNumber} x ${i} = ${tableNumber * i}`);
}

// Step 23: Use a for...of loop to print every hobby in your array
console.log("--- My Hobbies ---");
for (const hobby of hobbies) {
  console.log("I enjoy " + hobby);
}

// Step 24: Write a while loop that counts down from 5 to 1 and then prints Go!
console.log("--- Countdown ---");
let countdown = 5;
while (countdown > 0) {
  console.log(countdown);
  countdown--;
}
console.log("Go!");

// Step 25: Loop through an array of numbers and add them together to find the total
const numbers = [10, 20, 30, 40, 50];
let total = 0;

for (const num of numbers) {
  total = total + num; // Adds each number to total one by one (total becomes 150)
}
console.log("Total sum:", total);
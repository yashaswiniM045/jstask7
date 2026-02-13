// SECTION 1 — Date Object Tasks


// TASK 1 — Custom Digital Clock
console.log("\nTASK 1 — Custom Digital Clock");
/*
Question:
Create a live digital clock using:
new Date(), getHours(), getMinutes(), getSeconds(), setInterval()
Format:
Current Time: 14 : 05 : 09
(Add leading zero if value < 10)
*/

function digitalClock() {
  let now = new Date();

  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();

  // Leading zero
  hours = hours < 10 ? "0" + hours : hours;
  minutes = minutes < 10 ? "0" + minutes : minutes;
  seconds = seconds < 10 ? "0" + seconds : seconds;

  console.log(`Current Time: ${hours} : ${minutes} : ${seconds}`);
}

// Run every 1 second
setInterval(digitalClock, 1000);


// TASK 2 — Find Current Day Name
console.log("\nTASK 2 — Find Current Day Name");
/*
Question:
Use getDay()
Array:
["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"]
Print:
Today is Friday
*/

let days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
let todayIndex = new Date().getDay();
console.log("Today is", days[todayIndex]);


// TASK 3 — Age Calculator (Basic)
console.log("\nTASK 3 — Age Calculator");
/*
Question:
let birthYear = 2003
Use getFullYear()
Print:
Your age is 23
*/

let birthYear = 2003;
let currentYear = new Date().getFullYear();
let age = currentYear - birthYear;
console.log("Your age is", age);


// TASK 4 — Create Specific Date
console.log("\nTASK 4 — Create Specific Date");
/*
Question:
Create:
15 August 2020
10:30:45 AM
Using:
new Date()
setFullYear()
setMonth()
setDate()
setHours()
setMinutes()
setSeconds()
Print using:
toLocaleString()
*/

let customDate = new Date();

customDate.setFullYear(2020);
customDate.setMonth(7); // August = 7 (because month starts from 0)
customDate.setDate(15);

customDate.setHours(10);
customDate.setMinutes(30);
customDate.setSeconds(45);

console.log("Custom Date:", customDate.toLocaleString());

// SECTION 2 — setTimeout & setInterval


// TASK 5 — Delayed Message
console.log("\nTASK 5 — Delayed Message");
/*
Question:
Use setTimeout()
After 3 seconds print:
Welcome Naveen
*/

setTimeout(() => {
  console.log("Welcome Naveen");
}, 3000);

// TASK 6 — Stop Interval After 5 Seconds
console.log("\nTASK 6 — Stop Interval After 5 Seconds");
/*
Question:
Output:
1
2
3
4
5
Stopped

Use:
setInterval()
clearInterval()
*/

let count = 1;

let intervalId = setInterval(() => {
  console.log(count);

  if (count === 5) {
    clearInterval(intervalId);
    console.log("Stopped");
  }

  count++;
}, 1000);


// SECTION 3 — Promise Practice

// TASK 7 — Simple Promise
console.log("\nTASK 7 — Simple Promise");
/*
Question:
If number > 10 → resolve("Valid number")
Else → reject("Invalid number")
Handle using:
.then()
.catch()
.finally()
*/

let num = 12; // change this to test: 5, 8, 20 etc.

let checkNumber = new Promise((resolve, reject) => {
  if (num > 10) {
    resolve("Valid number");
  } else {
    reject("Invalid number");
  }
});

checkNumber
  .then((msg) => console.log("Resolved:", msg))
  .catch((err) => console.log("Rejected:", err))
  .finally(() => console.log("Promise Finished"));


// SECTION 4 — Fetch API Task


// TASK 8 — Fetch Product Prices
console.log("\nTASK 8 — Fetch Product Prices");
/*
Question:
API:
https://fakestoreapi.com/products
Print only:
Product: <title>
Price: <price>

*/

async function fetchProducts() {
  try {
    let res = await fetch("https://fakestoreapi.com/products");
    let data = await res.json();

    data.forEach((product) => {
      console.log("Product:", product.title);
      console.log("Price:", product.price);
      console.log("-----------------");
    });
  } catch (error) {
    console.log("Fetch Error:", error);
  }
}

fetchProducts();


// SECTION 5 — Execution Order Task


// TASK 9 — Execution Order
console.log("\nTASK 9 — Execution Order");
/*
Question:
function one(){ console.log("one"); }
function two(){ console.log("two"); }
function three(){ console.log("three"); }

one()
setTimeout(two,0)
three()

Predict Output and Explain Why.
*/

function one() {
  console.log("one");
}
function two() {
  console.log("two");
}
function three() {
  console.log("three");
}

one();
setTimeout(two, 0);
three();

console.log("Explanation: setTimeout goes to Web API queue, so 'three' prints before 'two'.");

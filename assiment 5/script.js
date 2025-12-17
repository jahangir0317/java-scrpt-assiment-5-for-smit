let output = document.getElementById("output");

/* ===============================
   Q1: Empty Multidimensional Array
================================ */
output.innerHTML += "<h3>Q1: Empty Multidimensional Array</h3>";
let multiArray = [];
output.innerHTML += "Declared empty multidimensional array.<br>";

/* ===============================
   Q2: Multidimensional Matrix
================================ */
output.innerHTML += "<h3>Q2: Multidimensional Matrix</h3>";
let matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];
output.innerHTML += matrix.join("<br>") + "<br>";

/* ===============================
   Q3: Counting 1 to 10
================================ */
output.innerHTML += "<h3>Q3: Counting 1 to 10</h3>";
for (let i = 1; i <= 10; i++) {
    output.innerHTML += i + " ";
}

/* ===============================
   Q4: Multiplication Table
================================ */
output.innerHTML += "<h3>Q4: Multiplication Table</h3>";
let tableNum = prompt("Enter table number:");
let tableLen = prompt("Enter table length:");

for (let i = 1; i <= tableLen; i++) {
    output.innerHTML += tableNum + " x " + i + " = " + (tableNum * i) + "<br>";
}

/* ===============================
   Q5: Fruits Array
================================ */
output.innerHTML += "<h3>Q5: Fruits List</h3>";
let fruits = ["apple", "banana", "mango", "orange", "strawberry"];

for (let i = 0; i < fruits.length; i++) {
    output.innerHTML += fruits[i] + "<br>";
}

/* ===============================
   Q6: Series Generation
================================ */
output.innerHTML += "<h3>Q6: Series</h3>";

// a) Counting
output.innerHTML += "Counting: ";
for (let i = 1; i <= 15; i++) {
    output.innerHTML += i + ", ";
}

// b) Reverse
output.innerHTML += "<br>Reverse: ";
for (let i = 10; i >= 1; i--) {
    output.innerHTML += i + ", ";
}

// c) Even
output.innerHTML += "<br>Even: ";
for (let i = 0; i <= 20; i += 2) {
    output.innerHTML += i + ", ";
}

// d) Odd
output.innerHTML += "<br>Odd: ";
for (let i = 1; i <= 19; i += 2) {
    output.innerHTML += i + ", ";
}

// e) Series
output.innerHTML += "<br>Series: ";
for (let i = 2; i <= 20; i += 2) {
    output.innerHTML += i + "k, ";
}

/* ===============================
   Q7: Search in Array
================================ */
output.innerHTML += "<h3>Q7: Search Item</h3>";
let items = ["cake", "apple pie", "cookie", "chips", "patties"];
let userInput = prompt("Enter item to search:");

let found = false;

for (let i = 0; i < items.length; i++) {
    if (items[i] === userInput) {
        found = true;
        break;
    }
}

if (found) {
    output.innerHTML += userInput + " is found in the list.<br>";
} else {
    output.innerHTML += userInput + " is not found in the list.<br>";
}

/* ===============================
   Q8: Largest Number
================================ */
output.innerHTML += "<h3>Q8: Largest Number</h3>";
let A = [24, 53, 78, 91, 12];
let largest = A[0];

for (let i = 1; i < A.length; i++) {
    if (A[i] > largest) {
        largest = A[i];
    }
}
output.innerHTML += "Largest number is: " + largest + "<br>";

/* ===============================
   Q9: Smallest Number
================================ */
output.innerHTML += "<h3>Q9: Smallest Number</h3>";
let smallest = A[0];

for (let i = 1; i < A.length; i++) {
    if (A[i] < smallest) {
        smallest = A[i];
    }
}
output.innerHTML += "Smallest number is: " + smallest + "<br>";

/* ===============================
   Q10: Multiples of 5 (1 to 100)
================================ */
output.innerHTML += "<h3>Q10: Multiples of 5</h3>";
for (let i = 5; i <= 100; i += 5) {
    output.innerHTML += i + ", ";
}

// Write a JavaScript program to find the total sum of all numbers present in an array.

let sum = [5, 10, 15, 20];
let totalSum = 0;
for (let i = 0; i < sum.length; i++) {
  totalSum = totalSum + sum[i];
}
console.log("Total sum is " + totalSum); // Total sum is 50
